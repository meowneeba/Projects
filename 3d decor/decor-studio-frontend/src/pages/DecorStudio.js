import React, { useEffect, useRef, useContext, useState } from 'react'
import { useLocation } from 'react-router-dom'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import api from '../api'
import { AuthContext } from '../contexts/AuthContext'
import LoadingScreen from '../components/LoadingScreen'
import DecorChatbot from '../components/DecorChatbot'

export default function DecorStudio() {
  const canvasRef = useRef()
  const btnRef = useRef()
  const { user } = useContext(AuthContext)
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const tplId = searchParams.get('tpl')
  const isLoading = searchParams.get('loading') === 'true'
  const [showLoading, setShowLoading] = useState(isLoading)

  useEffect(() => {
    if (!tplId) return

    // Create project when template is viewed
    if (user) {
      api('/projects/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ templateId: tplId })
      }).catch(error => {
        console.error('Error creating project:', error)
      })
    }

    api(`/templates/${tplId}`)
      .then(r => r.json())
      .then(tpl => {
        initViewer(`http://localhost:5000/${tpl.glbPath}`)
      })
      .catch(error => {
        console.error('Error loading template:', error)
      })
  }, [tplId, user])

  // Listen for model loaded event to hide loading overlay
  useEffect(() => {
    const handleModelLoaded = () => {
      // Don't hide loading overlay immediately - let LoadingScreen handle timing
      console.log('DecorStudio: Model loaded, but keeping overlay for LoadingScreen timing')
    }
    
    if (showLoading) {
      window.addEventListener('modelLoaded', handleModelLoaded)
    }
    
    return () => {
      window.removeEventListener('modelLoaded', handleModelLoaded)
    }
  }, [showLoading])

  // Save view functionality - moved outside initViewer
  useEffect(() => {
    const handleSaveView = () => {
      const canvas = canvasRef.current
      console.log('Canvas element:', canvas)
      console.log('Canvas width:', canvas?.width, 'height:', canvas?.height)
      
      if (!canvas) {
        console.error('Canvas not found')
        alert('Canvas not found. Please wait for the 3D model to load.')
        return
      }
      
      try {
        const dataURL = canvas.toDataURL('image/png')
        console.log('DataURL length:', dataURL.length)
        
        if (dataURL.length < 100) {
          console.error('DataURL too short, canvas might be empty')
          alert('Unable to capture image. Please ensure the 3D model is loaded.')
          return
        }
        
        const link = document.createElement('a')
        link.download = '3d-view.png'
        link.href = dataURL
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        console.log('Image download initiated successfully')
      } catch (error) {
        console.error('Error saving view:', error)
        alert('Error saving view: ' + error.message)
      }
    }

    const btn = btnRef.current
    if (btn && !showLoading) {
      btn.addEventListener('click', handleSaveView)
      return () => btn.removeEventListener('click', handleSaveView)
    }
  }, [showLoading]) // Re-run when loading state changes

  const initViewer = (url) => {
    const canvas = canvasRef.current
    const renderer = new THREE.WebGLRenderer({ 
      canvas, 
      antialias: true, 
      preserveDrawingBuffer: true // Important for toDataURL to work
    })
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.0

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf0f0f0)

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, .1, 1000)
    camera.position.set(0, 1.5, 3)

    // Enhanced lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.8)
    hemisphereLight.position.set(0, 20, 0)
    scene.add(hemisphereLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0)
    directionalLight.position.set(-3, 10, -10)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 2048
    directionalLight.shadow.mapSize.height = 2048
    directionalLight.shadow.camera.near = 0.5
    directionalLight.shadow.camera.far = 50
    scene.add(directionalLight)

    // Add additional fill light
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.5)
    fillLight.position.set(3, 5, 3)
    scene.add(fillLight)

    // Add back light for better definition
    const backLight = new THREE.DirectionalLight(0xffffff, 0.4)
    backLight.position.set(0, 5, 10)
    scene.add(backLight)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05

    const fit = (obj, offset = 1.25) => {
      const box = new THREE.Box3().setFromObject(obj)
      const size = box.getSize(new THREE.Vector3())
      const max = Math.max(size.x, size.y, size.z)
      const fov = camera.fov * Math.PI / 180
      const z = max / (2 * Math.tan(fov / 2)) * offset
      const ctr = box.getCenter(new THREE.Vector3())
      camera.position.set(ctr.x, ctr.y, z)
      camera.near = max / 100
      camera.far = max * 100
      camera.updateProjectionMatrix()
      controls.maxDistance = z * 10
      controls.target.copy(ctr)
      controls.update()
    }

    // Function to fix materials
    const fixMaterials = (object) => {
      object.traverse((child) => {
        if (child.isMesh) {
          // Enable shadows
          child.castShadow = true
          child.receiveShadow = true

          // Fix materials if they're completely black or missing
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach(mat => {
                if (mat && mat.color) {
                  // Only fix if material is completely black (0,0,0)
                  if (mat.color.r === 0 && mat.color.g === 0 && mat.color.b === 0) {
                    mat.color.setHex(0xdddddd) // Lighter neutral color
                  }
                  mat.needsUpdate = true
                }
              })
            } else {
              if (child.material.color) {
                // Only fix if material is completely black (0,0,0)
                if (child.material.color.r === 0 && child.material.color.g === 0 && child.material.color.b === 0) {
                  child.material.color.setHex(0xdddddd) // Lighter neutral color
                }
                child.material.needsUpdate = true
              }
            }
          }
        }
      })
    }

    const animate = () => {
      requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }

    new GLTFLoader().load(url,
      (gltf) => {
        const model = gltf.scene
        scene.add(model)

        // Fix materials before fitting
        fixMaterials(model)

        fit(model)
        animate()
        
        // Dispatch event to signal that 3D model is loaded
        window.dispatchEvent(new CustomEvent('modelLoaded', {
          detail: { templateId: tplId }
        }))
        
        // Track template usage
        api(`/templates/${tplId}/use`, { method: 'POST' })
          .then(r => r.json())
          .then(({ timesUsed }) => {
            console.log(`Template used ${timesUsed} times`)
          })
          .catch(error => {
            console.error('Error tracking template usage:', error)
          })
      },
      (progress) => {
        console.log('Loading progress:', (progress.loaded / progress.total * 100) + '%')
      },
      (error) => {
        console.error('Error loading GLB file:', error)
      }
    )

    // Handle resize
    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      <canvas ref={canvasRef} id="viewer"></canvas>
      {!showLoading && (
        <button
          ref={btnRef}
          className="save-view-btn"
          style={{
            position: 'fixed',
            top: '80px',
            right: '20px',
            zIndex: 999,
            background: '#B9984B',
            color: 'white',
            border: 'none',
            padding: '0 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            boxShadow: '0 2px 8px rgba(185, 152, 75, 0.3)',
            transition: 'all 0.2s ease',
            height: '36px',
            lineHeight: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          Save View
        </button>
      )}
      
      {/* Decor Chatbot - only show when not loading */}
      {!showLoading && <DecorChatbot />}
      
      {showLoading && (
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          zIndex: 1000 
        }}>
          <LoadingScreen onComplete={() => setShowLoading(false)} waitFor3D={true} />
        </div>
      )}
    </div>
  )
}