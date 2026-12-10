// =========================================================================
    // 1. HOTSPOT & EDUCATIONAL DATA MATCHING ALL PROTOTYPE PHOTOS
    // =========================================================================
    const HOTSPOTS = [
      {
        id: 0,
        name: "4-Grill Canopy Intake & Moss Duct Fan",
        tag: "4 Side Canopy Grills & Duct Fan",
        desc: "Crowned with dual solar panels on top and four angled white louver grills around the sloped green canopy. Polluted street air is drawn directly into all 4 side grills, pulled through the upper duct fan, and channeled down into the Moss Bioreactor Chamber.",
        benefit: "Draws Air In Through All 4 Top Grills",
        requiresXRay: false,
        anchor3D: new THREE.Vector3(0, 4.25, 0.78),
        camPos: new THREE.Vector3(2.8, 4.65, 3.6),
        camTarget: new THREE.Vector3(0, 3.95, 0)
      },
      {
        id: 1,
        name: "Digital Telemetry LCD Screen",
        tag: "Public Info Kiosk",
        desc: "Mounted inside a clean white weatherproof frame on the front of the upper housing, displaying real-time weather, temperature (29°C), humidity, air quality, and a QR code for live station telemetry.",
        benefit: "Instant street-level air & weather updates",
        requiresXRay: false,
        anchor3D: new THREE.Vector3(0, 3.18, 0.54),
        camPos: new THREE.Vector3(0.2, 3.25, 3.5),
        camTarget: new THREE.Vector3(0, 3.15, 0.2)
      },
      {
        id: 2,
        name: "Moss Bioreactor Chamber",
        tag: "Living Biological Core",
        desc: "Integrated into the front face of the vertical wooden slatted column right below the LCD screen, fed directly by the upper intake fan duct. Living moss inside absorbs CO₂ drawn in through the 4 top grills and produces fresh oxygen.",
        benefit: "Captures CO₂ & produces fresh O₂",
        requiresXRay: false,
        anchor3D: new THREE.Vector3(0, 1.87, 0.38),
        camPos: new THREE.Vector3(2.4, 2.15, 2.8),
        camTarget: new THREE.Vector3(0, 1.87, 0)
      },
      {
        id: 3,
        name: "HEPA & Activated Carbon Filters",
        tag: "Internal Base Filtration",
        desc: "Housed inside the dark triangular pyramid base behind the white louvered vents: a pleated HEPA filter traps 99% of fine PM2.5 dust and soot while Activated Carbon adsorbs smoke gases and odors before clean air exits.",
        benefit: "Traps 99% PM2.5 dust, smoke & odors",
        requiresXRay: true,
        anchor3D: new THREE.Vector3(0, 0.88, 0),
        camPos: new THREE.Vector3(-2.7, 1.85, 2.9),
        camTarget: new THREE.Vector3(0, 0.85, 0)
      },
      {
        id: 4,
        name: "Vented Tri-Base Outtake Platform",
        tag: "Bottom Clean Air Outtake",
        desc: "A dark gray faceted triangular pyramid base fitted with flush white slatted exhaust louver grills on all three faces (front-left, front-right, and rear). Purified, oxygen-rich air flows smoothly out from all three bottom vents at pedestrian level.",
        benefit: "3-sided clean O₂ exhaust around base",
        requiresXRay: false,
        anchor3D: new THREE.Vector3(-0.56, 0.62, 0.34),
        camPos: new THREE.Vector3(-2.2, 1.85, 3.1),
        camTarget: new THREE.Vector3(0, 0.72, 0)
      },
      {
        id: 5,
        name: "ESP32 & Battery (Rear LCD Door)",
        tag: "Rear Lockable Access & Smart Core",
        desc: "Mounted directly on the back of the LCD display housing behind a lockable white rear access door with a keyhole latch. Houses the ESP32 microcontroller, sensor wiring, and rechargeable solar battery pack right below the upper moss intake fan.",
        benefit: "Easy-access lockable rear door behind LCD",
        requiresXRay: false,
        anchor3D: new THREE.Vector3(0, 3.18, -0.46),
        camPos: new THREE.Vector3(-2.1, 3.35, -3.2),
        camTarget: new THREE.Vector3(0, 3.18, -0.15)
      }
    ];

    // =========================================================================
    // 2. GLOBAL 3D & SIMULATION STATE
    // =========================================================================
    let scene, camera, renderer, controls;
    let aeroGroup, outerShellMeshes = [], internalGroup;
    let intakeFanGroup, ductIntakeFanGroup, exhaustFanGroup;
    let rearDoorPivot;
    let targetDoorAngle = 0;
    let mossGlowLight;
    let lcdCanvas, lcdCtx, lcdTexture;
    let intakeParticles, ductParticles, exhaustParticles;
    let intakeData = [], ductData = [], exhaustData = [];

    let isXRay = false;
    let showParticles = true;
    let autoRotate = true;
    let trafficMode = 'calm';
    let targetFanSpeed = 0.08;
    let currentFanSpeed = 0.08;
    let activeHotspotId = 0;

    let camAnim = {
      active: false,
      startPos: new THREE.Vector3(),
      endPos: new THREE.Vector3(),
      startTarget: new THREE.Vector3(),
      endTarget: new THREE.Vector3(),
      progress: 0
    };

    const DEFAULT_CAM_POS = new THREE.Vector3(3.8, 3.1, 4.8);
    const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 2.35, 0);

    // =========================================================================
    // 3. DYNAMIC HTML5 CANVAS TEXTURE FOR THE FRONT LCD DISPLAY
    // =========================================================================
    function createLCDTexture() {
      lcdCanvas = document.createElement('canvas');
      lcdCanvas.width = 512;
      lcdCanvas.height = 820;
      lcdCtx = lcdCanvas.getContext('2d');
      lcdTexture = new THREE.CanvasTexture(lcdCanvas);
      lcdTexture.anisotropy = 4;
      updateLCDTexture();
      return lcdTexture;
    }

    function updateLCDTexture() {
      if (!lcdCtx) return;
      const ctx = lcdCtx;
      const w = lcdCanvas.width;
      const h = lcdCanvas.height;

      const isRush = trafficMode === 'rush';
      const co2Val = isRush ? '890 ppm' : '520 ppm';
      const pmVal = isRush ? '46 µg/m³' : '12 µg/m³';
      const statusText = isRush ? 'PURIFYING' : 'GOOD';
      const statusColor = isRush ? '#F59E0B' : '#10B981';

      // Sage-emerald gradient screen matching the prototype LCD
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#6B9E78');
      grad.addColorStop(0.45, '#467456');
      grad.addColorStop(1, '#264935');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Header Brand
      ctx.fillStyle = '#E2F5EA';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('AERO-TREE', 42, 62);

      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(40, 84);
      ctx.lineTo(w - 40, 84);
      ctx.stroke();

      // Weather Section (29°C)
      ctx.fillStyle = '#D1FAE5';
      ctx.font = '600 26px sans-serif';
      ctx.fillText('Weather', 42, 135);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 92px sans-serif';
      ctx.fillText('29°', 42, 235);
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText('C', 188, 195);

      ctx.fillStyle = '#E2F5EA';
      ctx.font = '24px sans-serif';
      ctx.fillText('Partly Cloudy • Davao City', 42, 278);

      // Humidity & Rain mini cards
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.beginPath();
      ctx.roundRect(42, 308, 205, 88, 14);
      ctx.roundRect(265, 308, 205, 88, 14);
      ctx.fill();

      ctx.fillStyle = '#D1FAE5';
      ctx.font = '20px sans-serif';
      ctx.fillText('Humidity', 60, 342);
      ctx.fillText('Rain Chance', 283, 342);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 30px monospace';
      ctx.fillText('74%', 60, 380);
      ctx.fillText('30%', 283, 380);

      // Live Air Quality Readout
      ctx.fillStyle = 'rgba(10, 32, 24, 0.45)';
      ctx.beginPath();
      ctx.roundRect(42, 418, w - 84, 185, 16);
      ctx.fill();

      ctx.fillStyle = '#A7F3D0';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('AIR QUALITY TELEMETRY', 64, 456);

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '24px sans-serif';
      ctx.fillText(`CO₂: ${co2Val}`, 64, 502);
      ctx.fillText(`PM2.5: ${pmVal}`, 64, 542);

      // Status Pill
      ctx.fillStyle = statusColor;
      ctx.beginPath();
      ctx.roundRect(64, 558, 180, 34, 10);
      ctx.fill();
      ctx.fillStyle = '#072219';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(statusText, 88, 582);

      // Bottom QR Code Box
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(w / 2 - 58, 632, 116, 116, 12);
      ctx.fill();

      // Stylized QR matrix pattern
      ctx.fillStyle = '#0F2922';
      const qx = w / 2 - 44;
      const qy = 646;
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          if ((r + c) % 2 === 0 || (r === 0 && c < 3) || (r === 5 && c > 2)) {
            ctx.fillRect(qx + c * 15, qy + r * 15, 11, 11);
          }
        }
      }

      ctx.fillStyle = '#D1FAE5';
      ctx.font = '600 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SCAN FOR LIVE DASHBOARD', w / 2, 782);
      ctx.textAlign = 'left';

      if (lcdTexture) lcdTexture.needsUpdate = true;
    }

    // =========================================================================
    // 4. BUILD THE 3D PROTOTYPE MODEL
    // =========================================================================
    function init3DScene() {
      const wrapper = document.getElementById('canvas-wrapper');
      const canvas = document.getElementById('aero-canvas');

      scene = new THREE.Scene();

      camera = new THREE.PerspectiveCamera(42, wrapper.clientWidth / wrapper.clientHeight, 0.1, 100);
      camera.position.copy(DEFAULT_CAM_POS);

      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
      renderer.setSize(wrapper.clientWidth, wrapper.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputEncoding = THREE.sRGBEncoding;

      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.target.copy(DEFAULT_CAM_TARGET);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 1.05;
      controls.minDistance = 2.4;
      controls.maxDistance = 11.5;
      controls.maxPolarAngle = Math.PI / 2 - 0.03;

      controls.addEventListener('start', () => {
        camAnim.active = false;
      });

      // Daylight Eco-Tech Lighting
      const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd1e5dc, 0.98);
      hemiLight.position.set(0, 12, 0);
      scene.add(hemiLight);

      const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.15);
      sunLight.position.set(5, 11, 7);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = 1024;
      sunLight.shadow.mapSize.height = 1024;
      sunLight.shadow.camera.near = 1;
      sunLight.shadow.camera.far = 25;
      const d = 5.0;
      sunLight.shadow.camera.left = -d;
      sunLight.shadow.camera.right = d;
      sunLight.shadow.camera.top = d;
      sunLight.shadow.camera.bottom = -d;
      scene.add(sunLight);

      const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.42);
      fillLight.position.set(-6, 5, -5);
      scene.add(fillLight);

      // Circular Light-Concrete Sidewalk Platform
      const plazaGeo = new THREE.CylinderGeometry(2.55, 2.65, 0.14, 64);
      const plazaMat = new THREE.MeshStandardMaterial({ color: 0xd9e0dd, roughness: 0.88, metalness: 0.04 });
      const plaza = new THREE.Mesh(plazaGeo, plazaMat);
      plaza.position.y = -0.07;
      plaza.receiveShadow = true;
      scene.add(plaza);

      const ringGeo = new THREE.RingGeometry(2.22, 2.28, 64);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x059669, side: THREE.DoubleSide, transparent: true, opacity: 0.25 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.004;
      scene.add(ring);

      aeroGroup = new THREE.Group();
      scene.add(aeroGroup);

      // Prototype Materials
      const darkBaseMat = new THREE.MeshStandardMaterial({
        color: 0x262b2a,
        roughness: 0.58,
        metalness: 0.20,
        transparent: true,
        opacity: 1.0
      });
      outerShellMeshes.push(darkBaseMat);

      const whiteEnamelMat = new THREE.MeshStandardMaterial({
        color: 0xf4f6f5,
        roughness: 0.42,
        metalness: 0.08,
        transparent: true,
        opacity: 1.0
      });
      outerShellMeshes.push(whiteEnamelMat);

      const sidePanelMat = new THREE.MeshStandardMaterial({
        color: 0xe3e5e2,
        roughness: 0.5,
        metalness: 0.06
      });

      const forestGreenMat = new THREE.MeshStandardMaterial({
        color: 0x3b6343,
        roughness: 0.52,
        metalness: 0.12
      });

      const woodSlatMat = new THREE.MeshStandardMaterial({
        color: 0xc8a16b,
        roughness: 0.62,
        metalness: 0.05
      });

      // -----------------------------------------------------------------------
      // A. VENTED TRIANGULAR PYRAMID BASE (All 3 Grills Flush on All 3 Faces)
      // -----------------------------------------------------------------------
      const baseGroup = new THREE.Group();

      const baseTopR = 0.68;
      const baseBotR = 1.72;
      const baseH = 1.15;

      const triBaseGeo = new THREE.CylinderGeometry(baseTopR, baseBotR, baseH, 3);
      const triBaseMesh = new THREE.Mesh(triBaseGeo, darkBaseMat);
      triBaseMesh.position.y = baseH / 2;
      triBaseMesh.castShadow = true;
      triBaseMesh.receiveShadow = true;
      baseGroup.add(triBaseMesh);

      const topApothem = baseTopR * 0.5;
      const botApothem = baseBotR * 0.5;
      const slopeAngle = Math.atan2(botApothem - topApothem, baseH);
      const normalY = Math.sin(slopeAngle);
      const normalZ = Math.cos(slopeAngle);

      const faceAngles = [-Math.PI / 3, Math.PI / 3, Math.PI];
      faceAngles.forEach(faceAngle => {
        const facePivot = new THREE.Group();
        facePivot.rotation.y = faceAngle;

        const panelY = 0.56;
        const fracY = panelY / baseH;
        const faceZAtPanelY = botApothem + (topApothem - botApothem) * fracY;
        const surfaceOffset = 0.012;

        const panelPivot = new THREE.Group();
        panelPivot.position.set(
          0,
          panelY + normalY * surfaceOffset,
          faceZAtPanelY + normalZ * surfaceOffset
        );
        panelPivot.rotation.x = -slopeAngle;

        const outerTrap = new THREE.Shape();
        outerTrap.moveTo(-0.62, -0.34);
        outerTrap.lineTo(0.62, -0.34);
        outerTrap.lineTo(0.35, 0.34);
        outerTrap.lineTo(-0.35, 0.34);
        outerTrap.closePath();

        const innerHole = new THREE.Path();
        innerHole.moveTo(-0.51, -0.26);
        innerHole.lineTo(0.51, -0.26);
        innerHole.lineTo(0.27, 0.26);
        innerHole.lineTo(-0.27, 0.26);
        innerHole.closePath();
        outerTrap.holes.push(innerHole);

        const frameGeo = new THREE.ExtrudeGeometry(outerTrap, {
          depth: 0.036,
          bevelEnabled: false
        });
        const frameMesh = new THREE.Mesh(frameGeo, whiteEnamelMat);
        frameMesh.castShadow = true;
        panelPivot.add(frameMesh);

        const ventBackShape = new THREE.Shape();
        ventBackShape.moveTo(-0.52, -0.27);
        ventBackShape.lineTo(0.52, -0.27);
        ventBackShape.lineTo(0.28, 0.27);
        ventBackShape.lineTo(-0.28, 0.27);
        ventBackShape.closePath();

        const ventBackMesh = new THREE.Mesh(
          new THREE.ShapeGeometry(ventBackShape),
          new THREE.MeshStandardMaterial({ color: 0x0f1413, roughness: 0.9 })
        );
        ventBackMesh.position.z = 0.01;
        panelPivot.add(ventBackMesh);

        for (let l = 0; l < 6; l++) {
          const frac = l / 5;
          const yPos = -0.21 + frac * 0.42;
          const slatWidth = 0.98 - frac * 0.44;
          const slat = new THREE.Mesh(
            new THREE.BoxGeometry(slatWidth, 0.032, 0.042),
            whiteEnamelMat
          );
          slat.position.set(0, yPos, 0.026);
          slat.rotation.x = 0.36;
          panelPivot.add(slat);
        }

        facePivot.add(panelPivot);
        baseGroup.add(facePivot);
      });

      aeroGroup.add(baseGroup);

      // -----------------------------------------------------------------------
      // B. VERTICAL WOODEN SLATTED COLUMN & FRONT-FACING DRY MOSS CHAMBER
      // -----------------------------------------------------------------------
      const lowerWoodNeck = createWoodCylinder(0.29, 0.28, 24, woodSlatMat, 0, Math.PI * 2);
      lowerWoodNeck.position.y = 1.29;
      aeroGroup.add(lowerWoodNeck);

      const midRearWood = createWoodCylinder(0.29, 0.88, 24, woodSlatMat, Math.PI * 0.96, Math.PI * 2.04);
      midRearWood.position.y = 1.87;
      aeroGroup.add(midRearWood);

      const upperWoodNeck = createWoodCylinder(0.29, 0.17, 24, woodSlatMat, 0, Math.PI * 2);
      upperWoodNeck.position.y = 2.395;
      aeroGroup.add(upperWoodNeck);

      // Front-Mounted Half-Cylinder Moss Bioreactor Window (y = 1.43 to 2.31, facing +Z)
      const mossGroup = new THREE.Group();
      mossGroup.position.set(0, 1.87, 0.04);

      const halfCapGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.065, 28, 1, false, -Math.PI * 0.5, Math.PI);
      const bottomCap = new THREE.Mesh(halfCapGeo, whiteEnamelMat);
      bottomCap.position.y = -0.44;
      const topCap = new THREE.Mesh(halfCapGeo, whiteEnamelMat);
      topCap.position.y = 0.44;
      mossGroup.add(bottomCap, topCap);

      [-0.30, 0.30].forEach(xPos => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.88, 0.075), whiteEnamelMat);
        post.position.set(xPos, 0, 0.02);
        mossGroup.add(post);
      });

      const greenChamberBack = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.84, 0.06),
        forestGreenMat
      );
      greenChamberBack.position.set(0, 0, 0.0);
      mossGroup.add(greenChamberBack);

      // Clear acrylic protective cover (no water)
      const frontGlassGeo = new THREE.CylinderGeometry(0.305, 0.305, 0.84, 28, 1, true, -Math.PI * 0.48, Math.PI * 0.96);
      const frontGlassMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.08,
        metalness: 0.05,
        transparent: true,
        opacity: 0.16,
        side: THREE.FrontSide,
        depthWrite: false
      });
      const frontGlass = new THREE.Mesh(frontGlassGeo, frontGlassMat);
      mossGroup.add(frontGlass);

      const mossStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.14, 0.76, 14),
        new THREE.MeshStandardMaterial({
          color: 0x2f6b1e,
          emissive: 0x14532d,
          emissiveIntensity: 0.25,
          roughness: 0.92
        })
      );
      mossStem.position.set(0, 0, 0.12);
      mossGroup.add(mossStem);

      const mossColors = [0x4d7c0f, 0x65a30d, 0x15803d, 0x84cc16, 0x3f7d20];
      for (let m = 0; m < 30; m++) {
        const ang = (Math.random() - 0.5) * Math.PI * 0.72;
        const rad = 0.09 + Math.random() * 0.11;
        const tuft = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.044 + Math.random() * 0.022, 0),
          new THREE.MeshStandardMaterial({ color: mossColors[m % mossColors.length], roughness: 0.86 })
        );
        tuft.position.set(
          Math.sin(ang) * rad,
          -0.33 + Math.random() * 0.66,
          0.06 + Math.cos(ang) * rad
        );
        mossGroup.add(tuft);
      }

      mossGlowLight = new THREE.PointLight(0x22c55e, 0.55, 2.0);
      mossGlowLight.position.set(0, 0, 0.22);
      mossGroup.add(mossGlowLight);

      aeroGroup.add(mossGroup);

      // -----------------------------------------------------------------------
      // B2. UPPER ENCLOSURE: FRONT LCD DISPLAY + UPPER MOSS INTAKE FAN + REAR DOOR
      // -----------------------------------------------------------------------
      const upperBoxGroup = new THREE.Group();
      upperBoxGroup.position.set(0, 3.18, 0);

      const bayInteriorMat = new THREE.MeshStandardMaterial({ color: 0x222625, roughness: 0.8 });
      const frontDivider = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.44, 0.08), bayInteriorMat);
      frontDivider.position.set(0, 0, 0.34);
      frontDivider.castShadow = true;

      const leftSideWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.44, 0.84), sidePanelMat);
      leftSideWall.position.set(-0.41, 0, 0);
      leftSideWall.castShadow = true;

      const rightSideWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.44, 0.84), sidePanelMat);
      rightSideWall.position.set(0.41, 0, 0);
      rightSideWall.castShadow = true;

      const topBayWall = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.06, 0.84), whiteEnamelMat);
      topBayWall.position.set(0, 0.69, 0);

      const botBayWall = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.06, 0.84), whiteEnamelMat);
      botBayWall.position.set(0, -0.69, 0);

      upperBoxGroup.add(frontDivider, leftSideWall, rightSideWall, topBayWall, botBayWall);

      // --- DEDICATED UPPER INTAKE FAN & AIR DUCT GOING DOWN TO THE MOSS ---
      const mossIntakeAssembly = new THREE.Group();
      mossIntakeAssembly.position.set(0, 0.52, -0.06);

      const fanShroud = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.14, 0.52),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.4 })
      );
      mossIntakeAssembly.add(fanShroud);

      const intakeGrillRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.21, 0.015, 8, 24),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 })
      );
      intakeGrillRing.rotation.x = Math.PI / 2;
      intakeGrillRing.position.y = -0.072;
      mossIntakeAssembly.add(intakeGrillRing);

      ductIntakeFanGroup = createFanMesh(0.21, 0xf59e0b);
      ductIntakeFanGroup.position.set(0, -0.02, 0);
      mossIntakeAssembly.add(ductIntakeFanGroup);

      const ductPipeMat = new THREE.MeshStandardMaterial({
        color: 0xa7f3d0,
        roughness: 0.2,
        metalness: 0.1,
        transparent: true,
        opacity: 0.38,
        depthWrite: false
      });
      const mainDuctPipe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.115, 0.115, 1.38, 20, 1, true),
        ductPipeMat
      );
      mainDuctPipe.position.set(0, -0.74, 0.02);
      mossIntakeAssembly.add(mainDuctPipe);

      [-0.12, -0.68, -1.24].forEach(dy => {
        const collar = new THREE.Mesh(
          new THREE.TorusGeometry(0.12, 0.014, 8, 24),
          new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.4, metalness: 0.5 })
        );
        collar.rotation.x = Math.PI / 2;
        collar.position.set(0, dy, 0.02);
        mossIntakeAssembly.add(collar);
      });

      upperBoxGroup.add(mossIntakeAssembly);

      // --- ELECTRONICS BAY ---
      const electronicsBayGroup = new THREE.Group();
      electronicsBayGroup.position.set(0, -0.08, 0.07);

      const backplate = new THREE.Mesh(
        new THREE.BoxGeometry(0.66, 1.06, 0.03),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
      );
      backplate.position.set(0, 0, 0.22);
      electronicsBayGroup.add(backplate);

      const espBoard = new THREE.Mesh(
        new THREE.BoxGeometry(0.30, 0.36, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.35, metalness: 0.45 })
      );
      espBoard.position.set(-0.13, 0.22, 0.16);
      electronicsBayGroup.add(espBoard);

      const espChip = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.16, 0.03),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
      );
      espChip.position.set(-0.13, 0.25, 0.12);
      electronicsBayGroup.add(espChip);

      const statusLed = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      statusLed.position.set(-0.19, 0.10, 0.12);
      electronicsBayGroup.add(statusLed);

      const relayModule = new THREE.Mesh(
        new THREE.BoxGeometry(0.19, 0.30, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4, metalness: 0.3 })
      );
      relayModule.position.set(0.17, 0.24, 0.16);
      electronicsBayGroup.add(relayModule);

      const batteryPack = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 0.42, 0.16),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.55 })
      );
      batteryPack.position.set(0, -0.24, 0.12);
      electronicsBayGroup.add(batteryPack);

      const batLabel = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.13, 0.02),
        new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.4 })
      );
      batLabel.position.set(0, -0.21, 0.035);
      electronicsBayGroup.add(batLabel);

      upperBoxGroup.add(electronicsBayGroup);

      // REAR ENCLOSURE WALL + LOCKABLE ACCESS DOOR
      const rearFrameTop = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.28, 0.04), whiteEnamelMat);
      rearFrameTop.position.set(0, 0.58, -0.40);
      const rearFrameBot = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.30, 0.04), whiteEnamelMat);
      rearFrameBot.position.set(0, -0.57, -0.40);
      const rearFrameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.86, 0.04), whiteEnamelMat);
      rearFrameLeft.position.set(-0.35, 0.01, -0.40);
      const rearFrameRight = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.86, 0.04), whiteEnamelMat);
      rearFrameRight.position.set(0.35, 0.01, -0.40);
      upperBoxGroup.add(rearFrameTop, rearFrameBot, rearFrameLeft, rearFrameRight);

      rearDoorPivot = new THREE.Group();
      rearDoorPivot.position.set(0.26, 0.01, -0.405);

      const insetDoorPanel = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.84, 0.035),
        new THREE.MeshStandardMaterial({ color: 0xd8dcd9, roughness: 0.48, metalness: 0.1 })
      );
      insetDoorPanel.position.set(-0.26, 0, 0);
      insetDoorPanel.castShadow = true;
      rearDoorPivot.add(insetDoorPanel);

      const doorSeam = new THREE.Mesh(
        new THREE.BoxGeometry(0.535, 0.855, 0.02),
        new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.7 })
      );
      doorSeam.position.set(-0.26, 0, 0.005);
      rearDoorPivot.add(doorSeam);

      const camLock = new THREE.Mesh(
        new THREE.CylinderGeometry(0.026, 0.026, 0.02, 16),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.25 })
      );
      camLock.rotation.x = Math.PI / 2;
      camLock.position.set(-0.44, -0.02, -0.018);
      rearDoorPivot.add(camLock);

      const keySlot = new THREE.Mesh(
        new THREE.BoxGeometry(0.008, 0.026, 0.024),
        new THREE.MeshBasicMaterial({ color: 0x0f172a })
      );
      keySlot.position.set(-0.44, -0.02, -0.02);
      rearDoorPivot.add(keySlot);

      upperBoxGroup.add(rearDoorPivot);

      const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.44, 0.12), whiteEnamelMat);
      lcdBezel.position.set(0, 0, 0.42);
      lcdBezel.castShadow = true;
      upperBoxGroup.add(lcdBezel);

      const innerBezel = new THREE.Mesh(
        new THREE.BoxGeometry(0.74, 1.26, 0.03),
        new THREE.MeshStandardMaterial({ color: 0x111816, roughness: 0.3 })
      );
      innerBezel.position.set(0, 0, 0.475);
      upperBoxGroup.add(innerBezel);

      const screenTex = createLCDTexture();
      const lcdScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.68, 1.18),
        new THREE.MeshBasicMaterial({ map: screenTex })
      );
      lcdScreen.position.set(0, 0, 0.492);
      upperBoxGroup.add(lcdScreen);

      aeroGroup.add(upperBoxGroup);

      // -----------------------------------------------------------------------
      // C. INVERTED PYRAMID SOLAR CANOPY & 4 SIDE AIR INTAKE GRILLS (y = 3.90 to 4.65)
      // -----------------------------------------------------------------------
      const canopyGroup = new THREE.Group();
      canopyGroup.position.set(0, 3.90, 0);

      const hoodGeo = new THREE.CylinderGeometry(1.36, 0.74, 0.68, 4);
      hoodGeo.rotateY(Math.PI / 4);
      const hoodMesh = new THREE.Mesh(hoodGeo, forestGreenMat);
      hoodMesh.position.y = 0.34;
      hoodMesh.castShadow = true;
      canopyGroup.add(hoodMesh);

      const topRim = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.07, 1.98), whiteEnamelMat);
      topRim.position.y = 0.69;
      topRim.castShadow = true;
      canopyGroup.add(topRim);

      const botRim = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.06, 1.06), whiteEnamelMat);
      botRim.position.y = 0.02;
      canopyGroup.add(botRim);

      const hoodSlope = Math.atan2(0.96 - 0.52, 0.68);
      [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach(rotY => {
        const sidePivot = new THREE.Group();
        sidePivot.rotation.y = rotY;

        const louverGroup = new THREE.Group();
        louverGroup.position.set(0, 0.35, 0.755);
        louverGroup.rotation.x = hoodSlope;

        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.44, 0.045), whiteEnamelMat);
        louverGroup.add(frame);

        const intakeBack = new THREE.Mesh(
          new THREE.BoxGeometry(1.06, 0.34, 0.05),
          new THREE.MeshStandardMaterial({ color: 0x0f1715, roughness: 0.85 })
        );
        intakeBack.position.z = 0.005;
        louverGroup.add(intakeBack);

        for (let i = 0; i < 4; i++) {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.042, 0.055), whiteEnamelMat);
          slat.position.set(0, -0.11 + i * 0.074, 0.022);
          slat.rotation.x = -0.35;
          louverGroup.add(slat);
        }

        sidePivot.add(louverGroup);
        canopyGroup.add(sidePivot);
      });

      const solarCellMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.65,
        roughness: 0.22
      });
      const gridLineMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.7,
        roughness: 0.25
      });

      [-0.46, 0.46].forEach(xPos => {
        const solarPanel = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.03, 1.78), solarCellMat);
        solarPanel.position.set(xPos, 0.73, 0);
        canopyGroup.add(solarPanel);

        for (let g = -3; g <= 3; g++) {
          const hLine = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.034, 0.014), gridLineMat);
          hLine.position.set(xPos, 0.73, g * 0.25);
          canopyGroup.add(hLine);
        }
        const vLine = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.034, 1.76), gridLineMat);
        vLine.position.set(xPos, 0.73, 0);
        canopyGroup.add(vLine);
      });

      aeroGroup.add(canopyGroup);

      // -----------------------------------------------------------------------
      // D. INTERNAL FILTRATION & FANS (Revealed inside Base in X-Ray)
      // -----------------------------------------------------------------------
      internalGroup = new THREE.Group();
      aeroGroup.add(internalGroup);

      intakeFanGroup = createFanMesh(0.32, 0xf59e0b);
      intakeFanGroup.position.set(0, 4.18, 0);
      internalGroup.add(intakeFanGroup);

      const hepaFilter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.40, 0.48, 0.30, 24),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 })
      );
      hepaFilter.position.set(0, 0.88, 0);
      internalGroup.add(hepaFilter);

      const carbonFilter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.48, 0.56, 0.28, 24),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9, metalness: 0.2 })
      );
      carbonFilter.position.set(0, 0.58, 0);
      internalGroup.add(carbonFilter);

      exhaustFanGroup = createFanMesh(0.42, 0x10b981);
      exhaustFanGroup.position.set(0, 0.32, 0);
      internalGroup.add(exhaustFanGroup);

      // -----------------------------------------------------------------------
      // E. ANIMATED AIRFLOW PARTICLES (Into All 4 Top Grills -> Duct Fan -> Moss -> 3-Sided Outtake)
      // -----------------------------------------------------------------------
      buildAirflowParticles();

      // Build clickable HTML hotspot pins over the canvas
      buildHotspotPins();

      window.addEventListener('resize', onWindowResize);
    }

    // Helper: Creates a cylindrical column wrapped with vertical wood slats over [startAng, endAng]
    function createWoodCylinder(radius, height, slatCount, material, startAng = 0, endAng = Math.PI * 2) {
      const group = new THREE.Group();
      const arcLen = endAng - startAng;
      const isFull = arcLen >= Math.PI * 1.99;

      const core = new THREE.Mesh(
        new THREE.CylinderGeometry(
          radius * 0.86,
          radius * 0.86,
          height,
          20,
          1,
          false,
          isFull ? 0 : startAng + Math.PI / 2,
          isFull ? Math.PI * 2 : arcLen
        ),
        new THREE.MeshStandardMaterial({ color: 0x4a3525, roughness: 0.85, side: THREE.DoubleSide })
      );
      group.add(core);

      for (let i = 0; i < slatCount; i++) {
        const ang = (i / slatCount) * Math.PI * 2;
        if (!isFull && (ang < startAng || ang > endAng)) continue;
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.036, height, 0.042), material);
        slat.position.set(Math.cos(ang) * radius, 0, Math.sin(ang) * radius);
        slat.rotation.y = -ang;
        slat.castShadow = true;
        group.add(slat);
      }
      return group;
    }

    // Helper: Creates a 3D multi-blade axial fan
    function createFanMesh(radius, hubColor) {
      const group = new THREE.Group();
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.025, 10, 28),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.3 })
      );
      ring.rotation.x = Math.PI / 2;
      group.add(ring);

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.06, 16),
        new THREE.MeshStandardMaterial({ color: hubColor, emissive: hubColor, emissiveIntensity: 0.35 })
      );
      group.add(hub);

      const bladeGeo = new THREE.BoxGeometry(radius * 0.85, 0.012, 0.07);
      const bladeMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.4, roughness: 0.4 });
      for (let b = 0; b < 6; b++) {
        const bladePivot = new THREE.Group();
        bladePivot.rotation.y = (b / 6) * Math.PI * 2;
        const blade = new THREE.Mesh(bladeGeo, bladeMat);
        blade.position.x = radius * 0.46;
        blade.rotation.x = 0.42;
        bladePivot.add(blade);
        group.add(bladePivot);
      }
      return group;
    }

    // Helper: Polluted Air In (Into All 4 Side Grills of Top Canopy) -> Duct Fan to Moss -> Clean Oxygen Out
    function buildAirflowParticles() {
      const count = 96; // 24 particles per side grill across all 4 grills

      // 1. TOP INTAKE: Polluted Amber Air flowing horizontally into ALL 4 Canopy Louver Grills
      const inGeo = new THREE.BufferGeometry();
      const inPositions = new Float32Array(count * 3);
      const grillAngles = [0, Math.PI / 2, Math.PI, -Math.PI / 2];

      for (let i = 0; i < count; i++) {
        const faceAng = grillAngles[i % 4];
        const lateral = (Math.random() - 0.5) * 0.92;
        const vertOff = (Math.random() - 0.5) * 0.24;
        const t = Math.random();

        intakeData.push({
          faceAng,
          lateral,
          vertOff,
          t,
          speed: 0.009 + Math.random() * 0.006
        });

        const dist = 0.70 + t * 1.35;
        const sinA = Math.sin(faceAng);
        const cosA = Math.cos(faceAng);
        const tanX = cosA;
        const tanZ = -sinA;

        inPositions[i * 3] = sinA * dist + tanX * lateral * (0.75 + t * 0.35);
        inPositions[i * 3 + 1] = 4.25 + vertOff + t * 0.14;
        inPositions[i * 3 + 2] = cosA * dist + tanZ * lateral * (0.75 + t * 0.35);
      }
      inGeo.setAttribute('position', new THREE.BufferAttribute(inPositions, 3));
      const inMat = new THREE.PointsMaterial({
        color: 0xd97706,
        size: 0.095,
        transparent: true,
        opacity: 0.88
      });
      intakeParticles = new THREE.Points(inGeo, inMat);
      aeroGroup.add(intakeParticles);

      // 2. INTERNAL DUCT STREAM: Air pulled by the upper intake fan (y = 3.70) down into the Moss Chamber (y = 2.15)
      const ductCount = 36;
      const ductGeo = new THREE.BufferGeometry();
      const ductPositions = new Float32Array(ductCount * 3);
      for (let i = 0; i < ductCount; i++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.random() * 0.075;
        const t = Math.random();
        ductData.push({ ang, rad, t, speed: 0.012 + Math.random() * 0.008 });
        ductPositions[i * 3] = Math.cos(ang) * rad;
        ductPositions[i * 3 + 1] = 2.15 + t * 1.58;
        ductPositions[i * 3 + 2] = -0.04 + Math.sin(ang) * rad;
      }
      ductGeo.setAttribute('position', new THREE.BufferAttribute(ductPositions, 3));
      const ductMat = new THREE.PointsMaterial({
        color: 0xf59e0b,
        size: 0.065,
        transparent: true,
        opacity: 0.92
      });
      ductParticles = new THREE.Points(ductGeo, ductMat);
      aeroGroup.add(ductParticles);

      // 3. BOTTOM OUTTAKE: Clean Emerald Oxygen flowing outward from all 3 Triangular Grills (-60°, +60°, 180°)
      const outGeo = new THREE.BufferGeometry();
      const outPositions = new Float32Array(count * 3);
      const grillDirections = [-Math.PI / 3, Math.PI / 3, Math.PI];
      for (let i = 0; i < count; i++) {
        const baseDir = grillDirections[i % 3];
        const spreadAng = baseDir + (Math.random() - 0.5) * 0.55;
        const t = Math.random();
        exhaustData.push({
          ang: spreadAng,
          t,
          speed: 0.008 + Math.random() * 0.006,
          yOff: (Math.random() - 0.5) * 0.22
        });
        const dist = 0.65 + t * 1.65;
        outPositions[i * 3] = Math.sin(spreadAng) * dist;
        outPositions[i * 3 + 1] = 0.55 - t * 0.25 + exhaustData[i].yOff;
        outPositions[i * 3 + 2] = Math.cos(spreadAng) * dist;
      }
      outGeo.setAttribute('position', new THREE.BufferAttribute(outPositions, 3));
      const outMat = new THREE.PointsMaterial({
        color: 0x10b981,
        size: 0.095,
        transparent: true,
        opacity: 0.92
      });
      exhaustParticles = new THREE.Points(outGeo, outMat);
      aeroGroup.add(exhaustParticles);
    }

    // =========================================================================
    // 5. CLICKABLE 3D HOTSPOT PINS & UI CONTROLS
    // =========================================================================
    function buildHotspotPins() {
      const layer = document.getElementById('hotspot-pins-layer');
      layer.innerHTML = '';
      HOTSPOTS.forEach((hs, idx) => {
        const btn = document.createElement('button');
        btn.id = `pin-3d-${idx}`;
        btn.className = 'hotspot-pin pointer-events-auto w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs border-2 border-white shadow-lg flex items-center justify-center cursor-pointer';
        btn.textContent = idx + 1;
        btn.title = hs.name;
        btn.onclick = () => selectHotspot(idx);
        layer.appendChild(btn);
      });
    }

    function updateHotspotPinPositions() {
      const wrapper = document.getElementById('canvas-wrapper');
      if (!wrapper || !camera) return;
      const w = wrapper.clientWidth;
      const h = wrapper.clientHeight;

      HOTSPOTS.forEach((hs, idx) => {
        const pin = document.getElementById(`pin-3d-${idx}`);
        if (!pin) return;

        if (hs.requiresXRay && !isXRay) {
          pin.style.opacity = '0';
          pin.style.pointerEvents = 'none';
          return;
        }

        const projected = hs.anchor3D.clone().project(camera);
        if (projected.z > 1) {
          pin.style.opacity = '0';
          pin.style.pointerEvents = 'none';
          return;
        }

        const x = (projected.x * 0.5 + 0.5) * w;
        const y = (-projected.y * 0.5 + 0.5) * h;

        pin.style.left = `${x}px`;
        pin.style.top = `${y}px`;
        pin.style.opacity = '1';
        pin.style.pointerEvents = 'auto';

        if (idx === activeHotspotId) {
          pin.classList.remove('bg-emerald-600');
          pin.classList.add('bg-lime-400', 'text-forest', 'scale-110');
        } else {
          pin.classList.add('bg-emerald-600', 'text-white');
          pin.classList.remove('bg-lime-400', 'text-forest', 'scale-110');
        }
      });
    }

    function selectHotspot(index) {
      activeHotspotId = index;
      const hs = HOTSPOTS[index];

      if (hs.requiresXRay && !isXRay) {
        setXRayState(true);
      }

      if (index === 5) {
        targetDoorAngle = 1.65;
      } else if (!isXRay) {
        targetDoorAngle = 0;
      }

      HOTSPOTS.forEach((_, i) => {
        const btn = document.getElementById(`hs-btn-${i}`);
        const badge = btn.querySelector('span');
        if (i === index) {
          btn.className = 'hs-btn text-left p-3 rounded-2xl border border-emerald-600 bg-emerald-50/90 text-forest font-semibold text-xs sm:text-sm transition cursor-pointer shadow-sm';
          badge.className = 'inline-block w-5 h-5 rounded-full bg-emerald-600 text-white text-center text-xs leading-5 font-bold mr-1';
        } else {
          btn.className = 'hs-btn text-left p-3 rounded-2xl border border-slate-200 bg-white hover:bg-emerald-50/50 text-forest font-semibold text-xs sm:text-sm transition cursor-pointer';
          badge.className = 'inline-block w-5 h-5 rounded-full bg-slate-200 text-forest text-center text-xs leading-5 font-bold mr-1';
        }
      });

      document.getElementById('part-tag').textContent = hs.tag;
      document.getElementById('part-title').textContent = `${index + 1}. ${hs.name}`;
      document.getElementById('part-desc').textContent = hs.desc;
      document.getElementById('part-benefit').textContent = hs.benefit;

      animateCameraTo(hs.camPos, hs.camTarget);
    }

    function animateCameraTo(endPos, endTarget) {
      autoRotate = false;
      controls.autoRotate = false;
      document.getElementById('rotate-label').textContent = 'Auto-Spin: OFF';

      camAnim.active = true;
      camAnim.startPos.copy(camera.position);
      camAnim.endPos.copy(endPos);
      camAnim.startTarget.copy(controls.target);
      camAnim.endTarget.copy(endTarget);
      camAnim.progress = 0;
    }

    function setXRayState(enabled) {
      isXRay = enabled;
      const btn = document.getElementById('btn-xray');
      const label = document.getElementById('xray-label');
      const badge = document.getElementById('view-badge');

      targetDoorAngle = isXRay ? 1.65 : (activeHotspotId === 5 ? 1.65 : 0);

      outerShellMeshes.forEach(mat => {
        mat.opacity = isXRay ? 0.18 : 1.0;
        mat.depthWrite = !isXRay;
        mat.needsUpdate = true;
      });

      if (isXRay) {
        btn.classList.remove('bg-emerald-600', 'hover:bg-emerald-700');
        btn.classList.add('bg-forest', 'hover:bg-slate-800');
        label.textContent = 'Solid View';
        badge.textContent = 'X-Ray & Rear Door Open';
        badge.classList.remove('bg-forest/90');
        badge.classList.add('bg-emerald-700');
      } else {
        btn.classList.add('bg-emerald-600', 'hover:bg-emerald-700');
        btn.classList.remove('bg-forest', 'hover:bg-slate-800');
        label.textContent = 'Peek Inside (X-Ray)';
        badge.textContent = 'Exterior Prototype View';
        badge.classList.add('bg-forest/90');
        badge.classList.remove('bg-emerald-700');
      }
    }

    function toggleXRay() {
      setXRayState(!isXRay);
    }

    function scrollToAndPeek() {
      document.getElementById('explore-3d').scrollIntoView({ behavior: 'smooth' });
      setXRayState(true);
      selectHotspot(0);
    }

    function toggleParticles() {
      showParticles = !showParticles;
      intakeParticles.visible = showParticles;
      if (ductParticles) ductParticles.visible = showParticles;
      exhaustParticles.visible = showParticles;
      document.getElementById('particles-label').textContent = showParticles ? 'Airflow: ON' : 'Airflow: OFF';
      document.getElementById('airflow-legend').style.opacity = showParticles ? '1' : '0.45';
    }

    function toggleAutoRotate() {
      autoRotate = !autoRotate;
      controls.autoRotate = autoRotate;
      document.getElementById('rotate-label').textContent = autoRotate ? 'Auto-Spin: ON' : 'Auto-Spin: OFF';
    }

    function resetCameraView() {
      activeHotspotId = 0;
      targetDoorAngle = 0;
      setXRayState(false);
      animateCameraTo(DEFAULT_CAM_POS, DEFAULT_CAM_TARGET);
      setTimeout(() => {
        autoRotate = true;
        controls.autoRotate = true;
        document.getElementById('rotate-label').textContent = 'Auto-Spin: ON';
      }, 950);
    }

    function setCameraPreset(preset) {
      if (preset === 'canopy') {
        selectHotspot(0);
      } else if (preset === 'front') {
        setXRayState(false);
        animateCameraTo(new THREE.Vector3(0, 2.8, 4.2), new THREE.Vector3(0, 2.6, 0));
      } else if (preset === 'reardoor') {
        selectHotspot(5);
      } else if (preset === 'base') {
        setXRayState(false);
        animateCameraTo(new THREE.Vector3(-2.2, 1.85, 3.1), new THREE.Vector3(0, 0.72, 0));
      } else if (preset === 'inside') {
        setXRayState(true);
        animateCameraTo(new THREE.Vector3(2.8, 1.9, 3.1), new THREE.Vector3(0, 0.8, 0));
      }
    }

    function highlightSystemStep(step) {
      for (let i = 1; i <= 4; i++) {
        const card = document.getElementById(`step-card-${i}`);
        if (i === step) {
          card.classList.add('border-2', 'border-emerald-600', 'shadow-md');
          card.classList.remove('border', 'border-slate-200');
        } else {
          card.classList.remove('border-2', 'border-emerald-600', 'shadow-md');
          card.classList.add('border', 'border-slate-200');
        }
      }
      if (step === 1) selectHotspot(0);
      if (step === 2) selectHotspot(2);
      if (step === 3) selectHotspot(3);
      if (step === 4) selectHotspot(4);
    }

    // =========================================================================
    // 6. INTERACTIVE "RUSH HOUR TRAFFIC" SMART AUTOMATION DEMO
    // =========================================================================
    function setTrafficMode(mode) {
      trafficMode = mode;
      const isRush = mode === 'rush';

      const btnCalm = document.getElementById('mode-calm');
      const btnRush = document.getElementById('mode-rush');

      if (isRush) {
        btnRush.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-amber-500 text-forest shadow transition cursor-pointer';
        btnCalm.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white text-forest hover:bg-emerald-50 border border-slate-200 transition cursor-pointer';
      } else {
        btnCalm.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 text-white shadow transition cursor-pointer';
        btnRush.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white text-forest hover:bg-amber-50 border border-slate-200 transition cursor-pointer';
      }

      document.getElementById('lcd-co2').innerHTML = isRush
        ? '890 <span class="text-xs font-normal text-slate-400">ppm</span>'
        : '520 <span class="text-xs font-normal text-slate-400">ppm</span>';
      document.getElementById('lcd-co2').className = isRush
        ? 'text-2xl font-bold text-amber-400'
        : 'text-2xl font-bold text-emerald-400';

      document.getElementById('lcd-pm25').innerHTML = isRush
        ? '46 <span class="text-xs font-normal text-slate-400">µg/m³</span>'
        : '12 <span class="text-xs font-normal text-slate-400">µg/m³</span>';
      document.getElementById('lcd-pm25').className = isRush
        ? 'text-2xl font-bold text-amber-400'
        : 'text-2xl font-bold text-emerald-400';

      const statusBadge = document.getElementById('lcd-status-badge');
      statusBadge.textContent = isRush ? 'PURIFYING FAST' : 'GOOD';
      statusBadge.className = isRush
        ? 'px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wide bg-amber-400 text-forest'
        : 'px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wide bg-emerald-500 text-forest';

      document.getElementById('lcd-fan').textContent = isRush ? '96%' : '65%';
      document.getElementById('lcd-fan-bar').style.width = isRush ? '96%' : '65%';

      const banner = document.getElementById('automation-banner');
      const autoMsg = document.getElementById('auto-message');
      const autoBadge = document.getElementById('auto-badge');

      if (isRush) {
        banner.classList.remove('bg-emerald-900');
        banner.classList.add('bg-amber-900');
        autoMsg.innerHTML = 'Traffic exhaust surge detected! AERO-TREE automatically boosted the moss intake fan & bottom exhaust fans to <strong>96% turbo speed</strong> to scrub CO₂ and PM2.5.';
        autoBadge.textContent = 'TURBO PURIFY • 96% FAN';
        targetFanSpeed = 0.24;
        if (mossGlowLight) mossGlowLight.intensity = 1.1;
      } else {
        banner.classList.add('bg-emerald-900');
        banner.classList.remove('bg-amber-900');
        autoMsg.innerHTML = 'Air quality is <strong>GOOD</strong>. Fans are cruising at an energy-saving <strong>65% speed</strong> while moss steadily absorbs ambient CO₂.';
        autoBadge.textContent = 'ECO CRUISE • 65% FAN';
        targetFanSpeed = 0.08;
        if (mossGlowLight) mossGlowLight.intensity = 0.65;
      }

      updateLCDTexture();
    }

    // =========================================================================
    // 7. ANIMATION LOOP & RESPONSIVE RESIZING
    // =========================================================================
    function onWindowResize() {
      const wrapper = document.getElementById('canvas-wrapper');
      if (!wrapper || !renderer || !camera) return;
      camera.aspect = wrapper.clientWidth / wrapper.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(wrapper.clientWidth, wrapper.clientHeight);
    }

    function animate() {
      requestAnimationFrame(animate);

      currentFanSpeed += (targetFanSpeed - currentFanSpeed) * 0.05;
      if (intakeFanGroup) intakeFanGroup.rotation.y += currentFanSpeed;
      if (ductIntakeFanGroup) ductIntakeFanGroup.rotation.y += currentFanSpeed * 1.25;
      if (exhaustFanGroup) exhaustFanGroup.rotation.y -= currentFanSpeed * 1.15;

      // Smoothly animate the rear lockable service door behind the LCD display
      if (rearDoorPivot) {
        rearDoorPivot.rotation.y += (targetDoorAngle - rearDoorPivot.rotation.y) * 0.08;
      }

      // Animate Top 4-Grill Intake -> Duct Fan to Moss -> Bottom 3-Sided Tri-Base Outtake
      const flowMult = trafficMode === 'rush' ? 1.8 : 1.0;
      if (showParticles && intakeParticles && exhaustParticles) {
        const inArr = intakeParticles.geometry.attributes.position.array;
        for (let i = 0; i < intakeData.length; i++) {
          const d = intakeData[i];
          d.t -= d.speed * flowMult;
          if (d.t < 0) d.t = 1;

          const dist = 0.70 + d.t * 1.35;
          const sinA = Math.sin(d.faceAng);
          const cosA = Math.cos(d.faceAng);
          const tanX = cosA;
          const tanZ = -sinA;

          inArr[i * 3] = sinA * dist + tanX * d.lateral * (0.75 + d.t * 0.35);
          inArr[i * 3 + 1] = 4.25 + d.vertOff + d.t * 0.14;
          inArr[i * 3 + 2] = cosA * dist + tanZ * d.lateral * (0.75 + d.t * 0.35);
        }
        intakeParticles.geometry.attributes.position.needsUpdate = true;

        if (ductParticles) {
          const ductArr = ductParticles.geometry.attributes.position.array;
          for (let i = 0; i < ductData.length; i++) {
            const d = ductData[i];
            d.t -= d.speed * flowMult;
            if (d.t < 0) d.t = 1;
            const swirl = d.ang + (1 - d.t) * 2.5;
            ductArr[i * 3] = Math.cos(swirl) * d.rad;
            ductArr[i * 3 + 1] = 2.15 + d.t * 1.58;
            ductArr[i * 3 + 2] = -0.04 + Math.sin(swirl) * d.rad;
          }
          ductParticles.geometry.attributes.position.needsUpdate = true;
        }

        const outArr = exhaustParticles.geometry.attributes.position.array;
        for (let i = 0; i < exhaustData.length; i++) {
          const d = exhaustData[i];
          d.t += d.speed * flowMult;
          if (d.t > 1) d.t = 0;
          const dist = 0.65 + d.t * 1.75;
          outArr[i * 3] = Math.sin(d.ang) * dist;
          outArr[i * 3 + 1] = 0.56 - d.t * 0.28 + d.yOff;
          outArr[i * 3 + 2] = Math.cos(d.ang) * dist;
        }
        exhaustParticles.geometry.attributes.position.needsUpdate = true;
      }

      if (camAnim.active) {
        camAnim.progress += 0.04;
        const ease = 1 - Math.pow(1 - Math.min(camAnim.progress, 1), 3);
        camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
        controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
        if (camAnim.progress >= 1) {
          camAnim.active = false;
        }
      }

      controls.update();
      updateHotspotPinPositions();
      renderer.render(scene, camera);
    }

    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest('[data-action]');
      if (!control) return;

      const { action, value } = control.dataset;
      switch (action) {
        case 'scroll-to-peek':
          scrollToAndPeek();
          break;
        case 'toggle-xray':
          toggleXRay();
          break;
        case 'toggle-particles':
          toggleParticles();
          break;
        case 'toggle-auto-rotate':
          toggleAutoRotate();
          break;
        case 'reset-camera':
          resetCameraView();
          break;
        case 'camera-preset':
          setCameraPreset(value);
          break;
        case 'select-hotspot':
          selectHotspot(Number(value));
          break;
        case 'highlight-step':
          highlightSystemStep(Number(value));
          break;
        case 'traffic-mode':
          setTrafficMode(value);
          break;
      }
    });

    window.onload = function () {
      try {
        init3DScene();
        animate();
      } catch (err) {
        console.error('3D initialization error:', err);
      }
    };
