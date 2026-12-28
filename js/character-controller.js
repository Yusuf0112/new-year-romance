
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js";

export class CharacterController {
  constructor(scene, camera, options = {}) {
    this.scene = scene;
    this.camera = camera;

    this.loader = new GLTFLoader();
    this.clock = new THREE.Clock();

    this.characters = {};
    this.activeCharacter = null;
    this.activeMixer = null;
    this.activeActions = {};
    this.currentAction = null;

    this.keys = {};
    this.speed = options.walkSpeed ?? 2.5;
    this.runSpeed = options.runSpeed ?? 5;
    this.rotationSpeed = 10;

    this.cameraOffset = new THREE.Vector3(0, 3.2, 6);
    this.cameraTarget = new THREE.Vector3();

    this.isReady = false;

    window.addEventListener("keydown", (event) => {
      this.keys[event.code] = true;
    });

    window.addEventListener("keyup", (event) => {
      this.keys[event.code] = false;
    });
  }

  async loadCharacter(name, path) {
    return new Promise((resolve, reject) => {
      this.loader.load(
        path,
        (gltf) => {
          const model = gltf.scene;

          model.name = name;
          model.position.set(0, 0, 0);

          model.traverse((object) => {
            if (object.isMesh) {
              object.castShadow = true;
              object.receiveShadow = true;
            }
          });

          this.scene.add(model);

          const mixer = new THREE.AnimationMixer(model);
          const actions = {};

          gltf.animations.forEach((clip) => {
            const key = clip.name.toLowerCase();

            actions[key] = mixer.clipAction(clip);
          });

          this.characters[name] = {
            model,
            mixer,
            actions,
            animations: gltf.animations.map((clip) => clip.name)
          };

          resolve(this.characters[name]);
        },
        undefined,
        (error) => {
          console.error(`Gagal memuat ${name}:`, error);
          reject(error);
        }
      );
    });
  }

  async loadCharacters() {
    await Promise.all([
      this.loadCharacter(
        "yusuf",
        "./assets/characters/yusuf.glb"
      ),
      this.loadCharacter(
        "sall",
        "./assets/characters/sall.glb"
      )
    ]);

    this.isReady = true;
  }

  setPOV(pov) {
    if (!this.isReady) {
      console.warn("Karakter belum selesai dimuat.");
      return;
    }

    const selected = pov.toLowerCase();

    if (!this.characters[selected]) {
      console.error("POV tidak dikenal:", pov);
      return;
    }

    Object.entries(this.characters).forEach(([name, character]) => {
      character.model.visible = name === selected;
    });

    this.activeCharacter = this.characters[selected];
    this.activeMixer = this.activeCharacter.mixer;
    this.activeActions = this.activeCharacter.actions;

    this.playAnimation("idle");
  }

  findAnimation(type) {
    const names = Object.keys(this.activeActions);

    const patterns = {
      idle: ["idle", "standing", "stand"],
      walk: ["walk", "walking"],
      run: ["run", "running", "jog"]
    };

    return names.find((name) =>
      patterns[type].some((pattern) => name.includes(pattern))
    );
  }

  playAnimation(type) {
    if (!this.activeCharacter) return;

    const animationName = this.findAnimation(type);

    if (!animationName) {
      console.warn(`Animasi ${type} tidak ditemukan.`);
      return;
    }

    const nextAction = this.activeActions[animationName];

    if (this.currentAction === nextAction) return;

    if (this.currentAction) {
      this.currentAction.fadeOut(0.2);
    }

    nextAction.reset();
    nextAction.fadeIn(0.2);
    nextAction.play();

    this.currentAction = nextAction;
  }

  update(delta) {
    if (!this.activeCharacter) return;

    const character = this.activeCharacter.model;

    const forward =
      this.keys["KeyW"] || this.keys["ArrowUp"] ? 1 :
      this.keys["KeyS"] || this.keys["ArrowDown"] ? -1 : 0;

    const sideways =
      this.keys["KeyD"] || this.keys["ArrowRight"] ? 1 :
      this.keys["KeyA"] || this.keys["ArrowLeft"] ? -1 : 0;

    const isMoving = forward !== 0 || sideways !== 0;
    const isRunning = this.keys["ShiftLeft"] || this.keys["ShiftRight"];

    if (isMoving) {
      const direction = new THREE.Vector3(sideways, 0, forward)
        .normalize();

      const cameraDirection = new THREE.Vector3();
      this.camera.getWorldDirection(cameraDirection);
      cameraDirection.y = 0;
      cameraDirection.normalize();

      const cameraRight = new THREE.Vector3()
        .crossVectors(cameraDirection, new THREE.Vector3(0, 1, 0))
        .normalize()
        .negate();

      const movement = new THREE.Vector3()
        .addScaledVector(cameraRight, direction.x)
        .addScaledVector(cameraDirection, direction.z)
        .normalize();

      const speed = isRunning ? this.runSpeed : this.speed;

      character.position.addScaledVector(movement, speed * delta);

      const targetRotation = Math.atan2(
        movement.x,
        movement.z
      );

      const rotationDifference = THREE.MathUtils.euclideanModulo(
        targetRotation - character.rotation.y + Math.PI,
        Math.PI * 2
      ) - Math.PI;

      character.rotation.y +=
        rotationDifference * Math.min(1, this.rotationSpeed * delta);

      this.playAnimation(isRunning ? "run" : "walk");
    } else {
      this.playAnimation("idle");
    }

    this.updateCamera(delta);
    this.activeMixer.update(delta);
  }

  updateCamera(delta) {
    const position = this.activeCharacter.model.position;

    this.cameraTarget.set(
      position.x,
      position.y + 1.5,
      position.z
    );

    const desiredPosition = position.clone().add(
      this.cameraOffset
    );

    this.camera.position.lerp(
      desiredPosition,
      Math.min(1, 5 * delta)
    );

    this.camera.lookAt(this.cameraTarget);
  }

  resetPosition() {
    if (!this.activeCharacter) return;

    this.activeCharacter.model.position.set(0, 0, 0);
  }

  dispose() {
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
  }
}
