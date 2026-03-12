# Zuntenium - The Quantum Innovation Hub
**Student Name**: [Insert Name]  
**Registration Number**: [Insert ID]  

## 1. Introduction
This project implements a fully interactive 3D virtual model of the **"Zuntenium" Quantum Innovation Hub**. The primary purpose is to demonstrate advanced computer graphics concepts—including hierarchical modeling, PBR lighting, and trigonometric animation—within a functional, real-time WebGL environment. The scene simulates a comprehensive educational ecosystem consisting of multiple specialized departments: a Reception Lobby, an AI & Cybersecurity Lab (featuring the Quantum Core), a Collaborative Workspace, a Smart Classroom, and various administrative departments (HR, Finance, IT).

## 2. System Architecture
The application utilizes a modular, class-based JavaScript architecture to abstract low-level WebGL context creation:
- **Core Engine**: Three.js (v160+) provides the WebGL encapsulation and mathematical classes like `Matrix4` and `PerspectiveCamera`.
- **Logic Layer**: A custom `Hub.js` class manages the scene graph, hierarchical parent-child relationships, and animation loops.
- **Rendering**: Leverages a `WebGLRenderer` with PCFSoftShadowMap for realistic occlusion and depth.
- **Physics & Control**: Navigational vector clamping and collision boundaries are implemented via `THREE.MathUtils.clamp()` and raycasting.

## 3. Graphics Pipeline Implementation
The project leverages the standard WebGL graphics pipeline through several key stages:
- **Vertex Processing**: Transforms local coordinates into global World Space using computed Model-View-Projection (MVP) matrices.
- **Projection Matrices**: Utilizes Perspective Projection to create realistic depth and foreshortening as the user navigates the hub.
- **Shading Models**: Implements Physically Based Rendering (PBR) via `MeshStandardMaterial` for architectural features and `MeshPhongMaterial` for high-gloss surfaces like desk tops and circular glass landmarks.
- **Shadow Mapping**: Uses a `DirectionalLight` to conduct a secondary shadow-render pass, generating depth maps for realistic fragment occlusion.

## 4. Mathematical Transformations
The scene graph is constructed and animated using fundamental affine transformations:
- **Translation (T)**: Used for interactive sliding doors and the positioning of all modular room assets.
- **Rotation (R)**: Employs Euler angles to lay floor planes and trigonometric sine/cosine functions to animate the security cameras, ceiling fans, and the hovering drones.
- **Scale (S)**: Multiplies basic primitives to create varied architectural features from a single cube hull.
- **Hierarchical Modeling**: Establishes parent-child relationships (e.g., Table Group -> Table Legs, Fan Group -> Rotating Blades), ensuring that transformations on a parent object propagate correctly to its children.

## 5. Challenges and Recommendations
- **Performance Optimization**: High-intensity lighting and shadows initially impacted frame rates. This was resolved by limiting shadow map resolution and using localized light sources for specific rooms.
- **Navigation Vector Clamping**: Custom boundary logic was implemented to prevent "wall-clipping," ensuring the user remains within the playable campus area.
- **Future Enhancements**: Integration of high-resolution normal and metallic maps would further enhance surface detail without increasing polycount.

## 6. Conclusion
The **Zuntenium** hub successfully translates raw algebraic matrices into an immersive spatial simulation. By integrating hierarchical modeling, complex animations, and advanced shading techniques, the project fulfills all foundational criteria for a modern 3D computer graphics application.
