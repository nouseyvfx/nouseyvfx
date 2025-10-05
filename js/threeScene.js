// threeScene.js — initializes cinematic 3D background (particles + wireframe)
let threeScene = (function(){
  let scene, camera, renderer, particleSystem, mesh;
  function init(){
    const canvas = document.getElementById('three-canvas');
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1.5, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.z = 8;
    scene.fog = new THREE.FogExp2(0x000000, 0.02);

    // particles
    const particles = new THREE.BufferGeometry();
    const count = 1200;
    const positions = new Float32Array(count * 3);
    for(let i=0;i<count;i++){
      const i3 = i*3;
      positions[i3] = (Math.random()-0.5) * 30;
      positions[i3+1] = (Math.random()-0.5) * 12;
      positions[i3+2] = (Math.random()-0.5) * 30;
    }
    particles.setAttribute('position', new THREE.BufferAttribute(positions,3));
    const pMat = new THREE.PointsMaterial({ size: 0.06, color:0xffffff, opacity:0.18, transparent:true});
    particleSystem = new THREE.Points(particles, pMat);
    scene.add(particleSystem);

    // wireframe icosahedron
    const geom = new THREE.IcosahedronGeometry(2.4, 2);
    const mat = new THREE.MeshBasicMaterial({ color:0xffffff, wireframe:true, opacity:0.04, transparent:true });
    mesh = new THREE.Mesh(geom, mat);
    scene.add(mesh);

    // light beam (cone)
    const beamGeom = new THREE.ConeGeometry(1.8, 6, 32,1,true);
    const beamMat = new THREE.MeshBasicMaterial({color:0xffffff, opacity:0.02, transparent:true, depthWrite:false});
    const beam = new THREE.Mesh(beamGeom, beamMat);
    beam.rotation.x = Math.PI;
    beam.position.set(0,2,0);
    scene.add(beam);

    const amb = new THREE.AmbientLight(0xffffff, 0.18);
    scene.add(amb);

    window.addEventListener('resize', onResize);

    // mouse parallax effect
    let mouse = {x:0,y:0};
    window.addEventListener('mousemove', (e)=>{
      mouse.x = (e.clientX / window.innerWidth) * 2 -1;
      mouse.y = (e.clientY / window.innerHeight) * 2 -1;
      const par = document.getElementById('parallax');
      if(par) par.style.transform = `translate(${mouse.x * 8}px, ${mouse.y * 8}px)`;
    });

    let t = 0;
    function animate(){
      requestAnimationFrame(animate);
      t += 0.005;
      mesh.rotation.y += 0.0015;
      mesh.rotation.x = Math.sin(t*0.4) * 0.08;
      particleSystem.rotation.y += 0.0006;
      particleSystem.position.x = Math.sin(t*0.2) * 0.4;
      renderer.render(scene, camera);
    }
    animate();
  }
  function onResize(){
    camera.aspect = window.innerWidth/window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight);
  }
  return { init };
})();