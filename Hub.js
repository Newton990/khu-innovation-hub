import * as THREE from 'three';

export class Hub {
    constructor(scene) {
        this.scene = scene;
        this.group = new THREE.Group();
        this.scene.add(this.group);
        this.interactiveObjects = [];
        this.animatedObjects = [];
        this.roomLights = {};

        this.init();
    }

    init() {
        this.createFloor();
        this.createWalls();
        this.createRooms();
        this.createOutdoor();
        this.createFlowers();
        this.createTrees();
        this.addQuantumCore();
        this.addDrones();
    }

    createFloor() {
        const floorGeometry = new THREE.PlaneGeometry(100, 70);
        const floorMaterial = new THREE.MeshStandardMaterial({
            color: 0xeeeeee,
            roughness: 0.8,
            metalness: 0.2
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = 0.01;
        floor.receiveShadow = true;
        this.group.add(floor);
    }

    createWalls() {
        // Perimeter Walls (Expanded to 100x70)
        this.group.add(this.createWall(100, 5, 0.5, 0, 2.5, -35)); // Back
        this.group.add(this.createWall(45, 5, 0.5, -27.5, 2.5, 35)); // Front L
        this.group.add(this.createWall(45, 5, 0.5, 27.5, 2.5, 35)); // Front R
        this.group.add(this.createWall(0.5, 5, 70, -50, 2.5, 0)); // Left
        this.group.add(this.createWall(0.5, 5, 70, 50, 2.5, 0)); // Right
    }

    createWall(w, h, d, x, y, z) {
        const geom = new THREE.BoxGeometry(w, h, d);
        const wall = new THREE.Mesh(geom, new THREE.MeshStandardMaterial({ color: 0xffffff }));
        wall.position.set(x, y, z);
        wall.castShadow = true;
        wall.receiveShadow = true;
        return wall;
    }

    createRooms() {
        // AI & Cybersecurity Lab - Neon/Electric Blue
        const lab = this.createRoom("AI Lab", -18, -10, 20, 15, 0x001f3f);
        this.addServers(lab);
        this.addSlidingDoor(lab, "LabDoor1", 0, 7.5);
        this.addDoor(lab, "LabDoor2", -10, 0);
        this.addCeilingFan(lab, 0, 4.8, 0);
        this.addRoomLight(lab, "AI Lab", -18, 4.5, -10);

        // Smart Classroom - Cobalt Blue
        const classroom = this.createRoom("Smart Classroom", 18, -10, 20, 15, 0x0047ab);
        this.addPodium(classroom);
        this.addDoor(classroom, "ClassroomDoor1", 0, 7.5);
        this.addSlidingDoor(classroom, "ClassroomDoor2", 10, 0);
        this.addCeilingFan(classroom, 0, 4.8, 0);
        this.addRoomLight(classroom, "Smart Classroom", 18, 4.5, -10);

        // Collaborative Workspace - Azure/Steel Blue
        const workspace = this.createRoom("Collab Hub", 0, 15, 56, 15, 0x4682b4);
        this.addTables(workspace);
        this.addCeilingFan(workspace, -15, 4.8, 0);
        this.addCeilingFan(workspace, 15, 4.8, 0);
        this.addRoomLight(workspace, "Collab Hub", 0, 4.5, 15);

        // Reception - Bright Sky Blue
        const reception = this.createRoom("Reception", 0, -2, 12, 8, 0x87ceeb);
        this.addReceptionDesk(reception);
        this.addSecurityCam(reception);
        this.addRoomLight(reception, "Reception", 0, 4.5, -2);
        this.addSlidingDoor(reception, "ReceptionDoor1", 0, 4);
        this.addDoor(reception, "ReceptionDoor2", -6, 0);
        this.addCeilingFan(reception, 0, 4.8, 0);

        for (let i = -4; i <= 4; i += 8) {
            const chair = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.5, 1.5), new THREE.MeshStandardMaterial({ color: 0x003366 }));
            chair.position.set(i, 0.25, 2);
            reception.add(chair);
        }

        // HR Department - Dark Royal Blue
        const hr = this.createRoom("HR Department", -38, 10, 20, 12, 0x002366);
        this.addOfficeFurniture(hr);
        this.addDoor(hr, "HRDoor1", 10, 0);
        this.addSlidingDoor(hr, "HRDoor2", 0, 6);
        this.addCeilingFan(hr, 0, 4.8, 0);
        this.addRoomLight(hr, "HR Dept", -38, 4.5, 10);

        // Finance Dept - Deep Navy Blue
        const finance = this.createRoom("Finance Dept", 38, 10, 20, 12, 0x000080);
        this.addOfficeFurniture(finance);
        this.addDoor(finance, "FinanceDoor1", -10, 0);
        this.addSlidingDoor(finance, "FinanceDoor2", 0, 6);
        this.addCeilingFan(finance, 0, 4.8, 0);
        this.addRoomLight(finance, "Finance Dept", 38, 4.5, 10);

        // Research Office - Slate Blue
        const research = this.createRoom("Research Office", -38, -20, 18, 12, 0x708090);
        this.addOfficeFurniture(research);
        this.addDoor(research, "ResDoor1", 9, 0);
        this.addSlidingDoor(research, "ResDoor2", 0, 6);
        this.addCeilingFan(research, 0, 4.8, 0);
        this.addRoomLight(research, "Research", -38, 4.5, -20);

        // IT Support - Electric Indigo Blue
        const it = this.createRoom("IT Support", 38, -20, 18, 12, 0x3f00ff);
        this.addOfficeFurniture(it);
        this.addDoor(it, "ITDoor1", -9, 0);
        this.addSlidingDoor(it, "ITDoor2", 0, 6);
        this.addCeilingFan(it, 0, 4.8, 0);
        this.addRoomLight(it, "IT Support", 38, 4.5, -20);

        // Add Labels to all rooms
        this.addRoomLabel(lab, "AI LAB", 0, 5, 7.6);
        this.addRoomLabel(classroom, "CLASSROOM", 0, 5, 7.6);
        this.addRoomLabel(workspace, "COLLAB HUB", 0, 5, 7.6);
        this.addRoomLabel(reception, "RECEPTION", 0, 5, 4.1);
        this.addRoomLabel(hr, "HR DEPT", 0, 5, 6.1);
        this.addRoomLabel(finance, "FINANCE", 0, 5, 6.1);
        this.addRoomLabel(research, "RESEARCH", 0, 5, 6.1);
        this.addRoomLabel(it, "IT SUPPORT", 0, 5, 6.1);
    }

    addRoomLabel(roomGroup, text, x, y, z) {
        const tex = this.createTextTexture(text, 256, 64, "#ffffff");
        const label = new THREE.Mesh(
            new THREE.PlaneGeometry(3, 0.75),
            new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
        );
        label.position.set(x, y, z);
        roomGroup.add(label);
    }

    createRoom(name, x, z, w, d, color) {
        const roomGroup = new THREE.Group();
        roomGroup.position.set(x, 0, z);
        roomGroup.userData = { name: name };

        // Floor
        const floorGeom = new THREE.PlaneGeometry(w, d);
        const floorMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.7 });
        const floor = new THREE.Mesh(floorGeom, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = 0.02;
        floor.receiveShadow = true;
        roomGroup.add(floor);

        // Walls
        const h = 5;
        // Painted Walls: derive a slightly lighter shade for the walls
        const wallColor = new THREE.Color(color).clone().multiplyScalar(1.2).getHex();
        const wallMat = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.6 });

        roomGroup.add(this.createLocalWall(w, h, 0.2, 0, h / 2, -d / 2, wallMat)); // Back
        roomGroup.add(this.createLocalWall(0.2, h, d, -w / 2, h / 2, 0, wallMat)); // Left
        roomGroup.add(this.createLocalWall(0.2, h, d, w / 2, h / 2, 0, wallMat)); // Right

        // Add Ceiling (Roof)
        const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color: 0xffffff }));
        ceiling.rotation.x = Math.PI / 2;
        ceiling.position.y = h;
        roomGroup.add(ceiling);

        this.group.add(roomGroup);
        return roomGroup;
    }

    createLocalWall(w, h, d, x, y, z, mat) {
        const geom = new THREE.BoxGeometry(w, h, d);
        const wall = new THREE.Mesh(geom, mat);
        wall.position.set(x, y, z);
        wall.castShadow = true;
        wall.receiveShadow = true;
        return wall;
    }
    addServers(room) {
        for (let i = -7; i <= 7; i += 3.5) {
            const server = new THREE.Group();
            server.position.set(i, 0, -4);
            const body = new THREE.Mesh(
                new THREE.BoxGeometry(1.5, 4, 1.2),
                new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9 })
            );
            body.position.y = 2;
            server.add(body);
            const light = new THREE.Mesh(
                new THREE.BoxGeometry(0.4, 0.1, 0.1),
                new THREE.MeshLambertMaterial({ color: 0x00ff00, emissive: 0x00ff00 })
            );
            light.position.set(0, 3.5, 0.61);
            server.add(light);
            room.add(server);
        }
    }

    addQuantumCore() {
        // Core center of AI Lab
        const core = new THREE.Mesh(
            new THREE.SphereGeometry(2, 32, 32),
            new THREE.MeshStandardMaterial({
                color: 0x00aaff,
                emissive: 0x0088ff,
                emissiveIntensity: 2,
                transparent: true,
                opacity: 0.8
            })
        );
        core.position.set(-18, 2.5, -10); // Center of AI Lab
        core.userData = { type: 'quantumCore' };
        this.scene.add(core);
        this.animatedObjects.push(core);

        const pointLight = new THREE.PointLight(0x00aaff, 50, 20);
        pointLight.position.set(-18, 2.5, -10);
        this.scene.add(pointLight);
    }

    addDrones() {
        for (let i = 0; i < 3; i++) {
            const drone = new THREE.Group();
            drone.position.set(Math.random() * 40 - 20, 10 + i * 2, 40 + i * 10);
            drone.userData = { type: 'drone', offset: i * 2 };

            const body = new THREE.Mesh(
                new THREE.BoxGeometry(1, 0.4, 1),
                new THREE.MeshStandardMaterial({ color: 0x222222 })
            );
            drone.add(body);

            const lights = new THREE.Mesh(
                new THREE.SphereGeometry(0.1, 8, 8),
                new THREE.MeshBasicMaterial({ color: 0x00ff00 })
            );
            lights.position.z = 0.5;
            drone.add(lights);

            this.scene.add(drone);
            this.animatedObjects.push(drone);
        }
    }

    addSlidingDoor(room, name, x, z) {
        const doorGroup = new THREE.Group();
        doorGroup.position.set(x, 0, z);
        doorGroup.userData = { type: 'slidingDoor', state: 'closed', name: name };
        const door = new THREE.Mesh(
            new THREE.BoxGeometry(4, 4.8, 0.1),
            new THREE.MeshPhongMaterial({ color: 0x88ccff, transparent: true, opacity: 0.4, shininess: 100 })
        );
        door.position.y = 2.4;
        doorGroup.add(door);
        room.add(doorGroup);
        this.interactiveObjects.push(doorGroup);
    }

    addDoor(room, name, x, z) {
        const doorPivot = new THREE.Group();
        doorPivot.position.set(x + 2, 0, z);
        doorPivot.userData = { type: 'hingeDoor', state: 'closed', name: name };
        const door = new THREE.Mesh(
            new THREE.BoxGeometry(4, 4.8, 0.2),
            new THREE.MeshStandardMaterial({ color: 0x4a2a1a })
        );
        door.position.set(-2, 2.4, 0);
        doorPivot.add(door);
        room.add(doorPivot);
        this.interactiveObjects.push(doorPivot);
    }

    addReceptionDesk(room) {
        const desk = new THREE.Mesh(
            new THREE.BoxGeometry(7, 1.2, 1.5),
            new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.4, roughness: 0.1 })
        );
        desk.position.set(0, 0.6, 1);
        room.add(desk);

        // Signage Updated to ZUNTENIUM
        const signTex = this.createTextTexture("ZUNTENIUM", 256, 64, "#00aaff");
        const sign = new THREE.Mesh(
            new THREE.PlaneGeometry(3, 0.75),
            new THREE.MeshBasicMaterial({ map: signTex, transparent: true })
        );
        sign.position.set(0, 3, -3.9);
        room.add(sign);
    }

    createTextTexture(text, width, height, color) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'rgba(0,0,0,0.8)';
        ctx.fillRect(0, 0, width, height);
        ctx.font = 'bold 36px Arial';
        ctx.fillStyle = color || 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, width / 2, height / 2);

        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }

    addSecurityCam(room) {
        const camGroup = new THREE.Group();
        camGroup.position.set(5.5, 4.5, -3.5);
        camGroup.userData = { type: 'securityCam' };
        const base = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 8), new THREE.MeshStandardMaterial({ color: 0x222222 }));
        camGroup.add(base);
        const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.4, 16), new THREE.MeshPhongMaterial({ color: 0x000000 }));
        lens.rotation.x = Math.PI / 2;
        lens.position.z = 0.2;
        camGroup.add(lens);
        room.add(camGroup);
        this.animatedObjects.push(camGroup);
    }

    addTables(workspace) {
        for (let x = -20; x <= 20; x += 10) {
            for (let z = -3; z <= 3; z += 6) {
                const table = new THREE.Group();
                table.position.set(x, 0, z);
                const top = new THREE.Mesh(new THREE.BoxGeometry(4, 0.1, 2), new THREE.MeshStandardMaterial({ color: 0x333333 }));
                top.position.y = 1;
                table.add(top);
                const leg = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1, 1.8), new THREE.MeshStandardMaterial({ color: 0x111111 }));
                leg.position.y = 0.5;
                table.add(leg);
                workspace.add(table);
            }
        }
    }

    addPodium(classroom) {
        const podium = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.3, 1), new THREE.MeshStandardMaterial({ color: 0x111111 }));
        podium.position.set(0, 0.65, -5);
        classroom.add(podium);
        // Screen
        const screen = new THREE.Mesh(new THREE.PlaneGeometry(8, 4.5), new THREE.MeshBasicMaterial({ color: 0x00aaff }));
        screen.position.set(0, 3, -7.3);
        classroom.add(screen);
    }

    addOfficeFurniture(room) {
        const desk = new THREE.Mesh(
            new THREE.BoxGeometry(4, 0.8, 1.5),
            new THREE.MeshStandardMaterial({ color: 0x444444 })
        );
        desk.position.set(0, 0.4, -2);
        room.add(desk);

        const chair = new THREE.Mesh(
            new THREE.BoxGeometry(0.8, 1.2, 0.8),
            new THREE.MeshStandardMaterial({ color: 0x111111 })
        );
        chair.position.set(0, 0.6, -1);
        room.add(chair);
    }

    addCeilingFan(room, x, y, z) {
        const fanGroup = new THREE.Group();
        fanGroup.position.set(x, y, z);
        fanGroup.userData = { type: 'ceilingFan' };

        // Base/Motor
        const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 16), new THREE.MeshStandardMaterial({ color: 0x222222 }));
        fanGroup.add(motor);

        // Rotating part
        const blades = new THREE.Group();
        blades.userData = { type: 'fanBlades' };
        for (let i = 0; i < 3; i++) {
            const blade = new THREE.Mesh(new THREE.BoxGeometry(4, 0.05, 0.8), new THREE.MeshStandardMaterial({ color: 0x333333 }));
            const pivot = new THREE.Group();
            pivot.rotation.y = (Math.PI * 2 / 3) * i;
            blade.position.x = 2;
            pivot.add(blade);
            blades.add(pivot);
        }
        blades.position.y = -0.2;
        fanGroup.add(blades);

        // Light attached to fan
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 8), new THREE.MeshBasicMaterial({ color: 0xffffaa }));
        bulb.position.y = -0.5;
        fanGroup.add(bulb);

        room.add(fanGroup);
        this.animatedObjects.push(blades);
    }

    addRoomLight(room, name, x, y, z) {
        const light = new THREE.PointLight(0xaaccff, 20, 15); // Subtle Blue Tint
        light.position.set(x, y, z);
        light.castShadow = true;
        this.scene.add(light);
        this.roomLights[name] = light;

        // Visual for the light
        const bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.2, 16, 8),
            new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        bulb.position.set(x, y, z);
        bulb.userData = { type: 'lightSwitch', roomName: name };
        this.scene.add(bulb);
        this.interactiveObjects.push(bulb);
    }

    createOutdoor() {
        const grass = new THREE.Mesh(
            new THREE.CircleGeometry(100, 32),
            new THREE.MeshStandardMaterial({ color: 0x244222 })
        );
        grass.rotation.x = -Math.PI / 2;
        grass.receiveShadow = true;
        this.scene.add(grass);

        // Path
        const path = new THREE.Mesh(
            new THREE.PlaneGeometry(10, 80),
            new THREE.MeshStandardMaterial({ color: 0x444444 })
        );
        path.rotation.x = -Math.PI / 2;
        path.position.set(0, 0.05, 40);
        this.scene.add(path);
    }

    createFlowers() {
        const flowerColors = [0xffadc2, 0xfff3ad, 0xadffb8, 0xadc2ff, 0xffadad];
        for (let z = 25; z < 75; z += 3) {
            // Left side
            this.addFlower(-6, z, flowerColors[Math.floor(Math.random() * flowerColors.length)]);
            // Right side
            this.addFlower(6, z, flowerColors[Math.floor(Math.random() * flowerColors.length)]);
        }
    }

    addFlower(x, z, color) {
        const stem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.05, 0.05, 0.5),
            new THREE.MeshStandardMaterial({ color: 0x1e5631 })
        );
        stem.position.set(x, 0.25, z);
        this.scene.add(stem);

        const petals = new THREE.Mesh(
            new THREE.SphereGeometry(0.2, 8, 8),
            new THREE.MeshStandardMaterial({ color: color })
        );
        petals.position.set(x, 0.5, z);
        this.scene.add(petals);
    }

    createTrees() {
        const treePositions = [
            [-22, 28], [-18, 40], [-25, 50],
            [22, 28], [18, 40], [25, 50],
            [-30, 15], [30, 15],
            [-10, 35], [10, 35]
        ];
        treePositions.forEach(pos => {
            this.addTree(pos[0], pos[1]);
        });
    }

    addTree(x, z) {
        const group = new THREE.Group();
        group.position.set(x, 0, z);

        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.3, 0.4, 3, 8),
            new THREE.MeshStandardMaterial({ color: 0x4a2a1a })
        );
        trunk.position.y = 1.5;
        trunk.castShadow = true;
        group.add(trunk);

        const foliage = new THREE.Mesh(
            new THREE.ConeGeometry(2, 5, 8),
            new THREE.MeshStandardMaterial({ color: 0x1e5631 })
        );
        foliage.position.y = 5;
        foliage.castShadow = true;
        group.add(foliage);

        this.scene.add(group);
    }

    createParkingLot() {
        // Removed to simplify scene
    }

    createStreetLights() {
        // Removed to simplify scene
    }

    update(time) {
        this.animatedObjects.forEach(obj => {
            if (obj.userData.type === 'securityCam') {
                obj.rotation.y = Math.sin(time) * 0.7;
            } else if (obj.userData.type === 'fanBlades') {
                obj.rotation.y += 0.2;
            } else if (obj.userData.type === 'quantumCore') {
                obj.scale.setScalar(1 + Math.sin(time * 2) * 0.1);
                obj.rotation.y += 0.01;
            } else if (obj.userData.type === 'drone') {
                const off = obj.userData.offset;
                obj.position.y += Math.sin(time + off) * 0.05;
                obj.position.x += Math.cos(time + off) * 0.05;
            }
        });
    }
}
