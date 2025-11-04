export default function Home() {
  const script = {
    title: "How to Get PVT LTD Company Registration - 1 Minute Guide",
    duration: "60 seconds",
    language: "Hinglish",
    scenes: [
      {
        scene: 1,
        time: "0-8 sec",
        type: "HOOK",
        visual: "Close-up face with shocked expression",
        dialogue: "Kya aapko pata hai? Sirf 7 din mein aap apni PVT LTD company register kar sakte ho! Lekin 99% log yeh galtiyan kar dete hain...",
        onScreen: "❌ 99% FAIL\n✅ 7 DAYS ONLY"
      },
      {
        scene: 2,
        time: "8-18 sec",
        type: "PROBLEM",
        visual: "B-roll of paperwork, confused person",
        dialogue: "Documents ka chakkar, ministry ki website, DSC, DIN... sab confusing lagta hai na? Par main aapko sabse easy tarika bataunga!",
        onScreen: "TOO CONFUSING? 🤯"
      },
      {
        scene: 3,
        time: "18-35 sec",
        type: "SOLUTION - STEP BY STEP",
        visual: "Animated checklist appearing",
        dialogue: "Step 1: DSC aur DIN nikalo - ek din mein ho jayega. Step 2: Company name approve karao - 2-3 din. Step 3: MOA aur AOA file karo. Step 4: Certificate mil jayega!",
        onScreen: "✅ DSC + DIN\n✅ Name Approval\n✅ MOA/AOA\n✅ Certificate"
      },
      {
        scene: 4,
        time: "35-45 sec",
        type: "REQUIREMENTS",
        visual: "Simple icons appearing",
        dialogue: "Chahiye kya? Bus 2 directors, 2 shareholders - same bhi ho sakte hain. Minimum capital? Bas 1 lakh rupay! Aur kuch documents - PAN, Aadhaar, address proof.",
        onScreen: "2️⃣ Directors\n2️⃣ Shareholders\n💰 ₹1 Lakh"
      },
      {
        scene: 5,
        time: "45-53 sec",
        type: "BENEFITS",
        visual: "Quick text animations",
        dialogue: "Benefits? Limited liability, tax benefits, funding easily milti hai, aur credibility badh jaati hai. Big clients sirf PVT LTD companies ke saath kaam karte hain!",
        onScreen: "🛡️ Protection\n💰 Tax Benefits\n🚀 Funding"
      },
      {
        scene: 6,
        time: "53-60 sec",
        type: "CTA - CALL TO ACTION",
        visual: "Face to camera with energy",
        dialogue: "Toh wait mat karo! Description mein link hai - free consultation ke liye. Aur agar helpful laga, toh like aur follow zaroor karo! Dekhte hain next video mein!",
        onScreen: "👇 FREE CONSULTATION\n❤️ LIKE & FOLLOW"
      }
    ],
    notes: [
      "Use fast cuts every 2-3 seconds to maintain attention",
      "Add trending background music with beat drops",
      "Use zoom-in effects during important points",
      "Add text animations for key words",
      "Keep energy high throughout",
      "Use hand gestures while explaining steps",
      "Background should be clean and professional"
    ],
    hashtags: [
      "#PvtLtdCompany",
      "#CompanyRegistration",
      "#BusinessIndia",
      "#Startup",
      "#Entrepreneur",
      "#BusinessTips",
      "#MSME",
      "#IndianBusiness",
      "#LegalAdvice",
      "#BusinessGrowth"
    ]
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          marginBottom: '10px',
          color: '#1a202c',
          textAlign: 'center'
        }}>
          🎬 YouTube Shorts Script
        </h1>
        <h2 style={{
          fontSize: '20px',
          color: '#667eea',
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          {script.title}
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '15px',
          marginBottom: '30px',
          padding: '20px',
          background: '#f7fafc',
          borderRadius: '10px'
        }}>
          <div>
            <strong style={{ color: '#667eea' }}>Duration:</strong> {script.duration}
          </div>
          <div>
            <strong style={{ color: '#667eea' }}>Language:</strong> {script.language}
          </div>
          <div>
            <strong style={{ color: '#667eea' }}>Total Scenes:</strong> {script.scenes.length}
          </div>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <h3 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            marginBottom: '20px',
            color: '#2d3748'
          }}>
            📝 Scene Breakdown
          </h3>

          {script.scenes.map((scene, index) => (
            <div key={index} style={{
              marginBottom: '25px',
              padding: '25px',
              background: index % 2 === 0 ? '#f7fafc' : '#fff',
              borderLeft: '5px solid #667eea',
              borderRadius: '10px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <h4 style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#667eea'
                }}>
                  Scene {scene.scene}: {scene.type}
                </h4>
                <span style={{
                  background: '#667eea',
                  color: 'white',
                  padding: '5px 15px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  {scene.time}
                </span>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <strong style={{ color: '#2d3748' }}>🎥 Visual:</strong>
                <p style={{ margin: '5px 0 0 0', color: '#4a5568' }}>{scene.visual}</p>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <strong style={{ color: '#2d3748' }}>🎤 Dialogue:</strong>
                <p style={{
                  margin: '5px 0 0 0',
                  color: '#4a5568',
                  fontStyle: 'italic',
                  background: 'white',
                  padding: '10px',
                  borderRadius: '5px'
                }}>
                  "{scene.dialogue}"
                </p>
              </div>

              <div>
                <strong style={{ color: '#2d3748' }}>📱 On-Screen Text:</strong>
                <pre style={{
                  margin: '5px 0 0 0',
                  color: '#4a5568',
                  background: '#1a202c',
                  color: '#f7fafc',
                  padding: '10px',
                  borderRadius: '5px',
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'monospace'
                }}>
                  {scene.onScreen}
                </pre>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginBottom: '30px',
          padding: '25px',
          background: '#fffaf0',
          borderRadius: '10px',
          borderLeft: '5px solid #ed8936'
        }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            marginBottom: '15px',
            color: '#2d3748'
          }}>
            💡 Production Notes
          </h3>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            {script.notes.map((note, index) => (
              <li key={index} style={{
                marginBottom: '8px',
                color: '#4a5568',
                lineHeight: '1.6'
              }}>
                {note}
              </li>
            ))}
          </ul>
        </div>

        <div style={{
          padding: '25px',
          background: '#e6fffa',
          borderRadius: '10px',
          borderLeft: '5px solid #38b2ac'
        }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            marginBottom: '15px',
            color: '#2d3748'
          }}>
            #️⃣ Recommended Hashtags
          </h3>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px'
          }}>
            {script.hashtags.map((tag, index) => (
              <span key={index} style={{
                background: '#38b2ac',
                color: 'white',
                padding: '8px 15px',
                borderRadius: '20px',
                fontSize: '14px'
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div style={{
          marginTop: '40px',
          textAlign: 'center',
          padding: '30px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '10px',
          color: 'white'
        }}>
          <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>🚀 Ready to Shoot!</h3>
          <p style={{ fontSize: '16px', opacity: 0.9 }}>
            This script is optimized for YouTube Shorts algorithm with a strong hook,<br/>
            clear value proposition, and powerful call-to-action.
          </p>
        </div>
      </div>
    </div>
  );
}
