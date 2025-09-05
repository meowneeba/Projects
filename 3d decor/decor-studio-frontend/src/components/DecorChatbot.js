import React, { useState, useRef, useEffect } from 'react'
import './DecorChatbot.css'

export default function DecorChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hi! I'm your 3D Decor Assistant! 🎨 I can help you with design tips, color suggestions, furniture placement, and more. What would you like to know about your room design?",
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Design suggestions and responses
  const designSuggestions = {
    'color': [
      "For a modern look, try a neutral palette with one accent color. Warm grays and whites create a timeless foundation.",
      "Consider the 60-30-10 rule: 60% dominant color, 30% secondary color, and 10% accent color.",
      "Natural light affects how colors appear. Test your paint samples at different times of day!",
      "2024 trending colors: Sage green, terracotta, and deep navy for sophisticated spaces."
    ],
    'furniture': [
      "Start with the largest piece (like a sofa or bed) and build around it. This creates a focal point.",
      "Leave 18-24 inches of walking space between furniture pieces for comfortable movement.",
      "Mix different furniture styles for an eclectic look, but keep one element consistent (like wood tone).",
      "Curved furniture is trending in 2024 - think rounded sofas and organic shapes."
    ],
    'lighting': [
      "Layer your lighting: ambient (overhead), task (reading lamps), and accent (decorative) for the best atmosphere.",
      "Use warm white bulbs (2700K-3000K) for living spaces and cool white (4000K-5000K) for workspaces.",
      "Mirrors can double your natural light and make small spaces feel larger!",
      "Statement lighting fixtures are huge in 2024 - oversized pendants and sculptural lamps."
    ],
    'small space': [
      "Use multifunctional furniture like storage ottomans or sofa beds to maximize space.",
      "Hang curtains higher and wider than windows to create the illusion of larger windows.",
      "Choose furniture with exposed legs to create visual breathing room.",
      "Vertical storage solutions and wall-mounted furniture are perfect for small spaces."
    ],
    'budget': [
      "Start with quality basics and add trendy pieces gradually. Good furniture lasts longer.",
      "Mix high-end and budget pieces. Splurge on items you use daily, save on decorative items.",
      "Consider second-hand furniture for unique pieces at a fraction of the cost.",
      "DIY projects and upcycling are trending - transform old pieces with paint and new hardware."
    ],
    'style': [
      "Modern: Clean lines, minimal decor, neutral colors with bold accents.",
      "Traditional: Rich textures, classic patterns, warm wood tones, and layered accessories.",
      "Scandinavian: Light woods, white walls, natural textures, and plenty of plants.",
      "Japandi: Japanese minimalism meets Scandinavian hygge - clean lines with warmth.",
      "Coastal Grandmother: Nautical elements, vintage touches, and comfortable elegance.",
      "Dark Academia: Rich colors, leather, books, and sophisticated mood lighting."
    ],
    'bedroom': [
      "Create a sleep sanctuary with soft lighting, calming colors, and comfortable bedding.",
      "Layer your bedding: fitted sheet, flat sheet, duvet, and decorative pillows for luxury.",
      "Keep electronics out of the bedroom for better sleep quality.",
      "2024 trend: Canopy beds and four-poster frames are making a comeback!"
    ],
    'kitchen': [
      "Open shelving is trending - display beautiful dishes and add personality.",
      "Two-tone cabinets (dark lowers, light uppers) create visual interest.",
      "Quartz countertops are popular for their durability and low maintenance.",
      "Kitchen islands with seating are perfect for casual dining and entertaining."
    ],
    'bathroom': [
      "Freestanding tubs are the ultimate luxury statement in modern bathrooms.",
      "Large format tiles create a seamless, spa-like atmosphere.",
      "Double vanities are perfect for shared bathrooms and morning routines.",
      "2024 trend: Colored bathroom fixtures in sage green and matte black."
    ],
    'living room': [
      "Create conversation areas with furniture arranged in a U or L shape.",
      "Statement rugs anchor the space and add texture and color.",
      "Mix seating heights and styles for visual interest and comfort.",
      "2024 trend: Sectional sofas with built-in storage and modular designs."
    ],
    'gaming room': [
      "RGB lighting creates the perfect gaming atmosphere - sync with your setup!",
      "Ergonomic gaming chairs are essential for long gaming sessions.",
      "Soundproofing panels improve audio quality and reduce noise.",
      "2024 trend: Gaming rooms with streaming setups and green screen walls."
    ],
    'study room': [
      "Natural light is crucial for productivity - position desk near windows.",
      "Ergonomic office chairs prevent back pain during long study sessions.",
      "Minimalist design reduces distractions and promotes focus.",
      "2024 trend: Biophilic design with plants and natural materials for better concentration."
    ],
    'tv lounge': [
      "TV should be at eye level when seated - mount at 42-48 inches from floor.",
      "Surround sound speakers create immersive movie-watching experience.",
      "Dark walls or curtains reduce glare and improve viewing experience.",
      "2024 trend: Projector setups and hidden TV cabinets for clean aesthetics."
    ],
    'trending': [
      "Biophilic design: Bringing nature indoors with plants, natural materials, and organic shapes.",
      "Maximalism is back: Bold patterns, rich colors, and curated collections.",
      "Sustainable design: Eco-friendly materials, vintage pieces, and energy-efficient lighting.",
      "Smart home integration: Voice-controlled lighting and automated window treatments.",
      "Wellness spaces: Dedicated areas for meditation, yoga, and self-care routines."
    ],
    'culture': [
      "Moroccan style: Rich colors, intricate patterns, and cozy seating areas.",
      "Japanese Zen: Minimalist design, natural materials, and peaceful simplicity.",
      "Mediterranean: White walls, blue accents, and rustic wooden elements.",
      "Bohemian: Eclectic mix of patterns, textures, and global influences.",
      "Industrial: Exposed brick, metal accents, and raw materials for urban chic."
    ]
  }

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase()
    
    // Check for keywords and provide relevant suggestions
    if (message.includes('color') || message.includes('paint')) {
      return designSuggestions.color[Math.floor(Math.random() * designSuggestions.color.length)]
    } else if (message.includes('furniture') || message.includes('sofa') || message.includes('chair')) {
      return designSuggestions.furniture[Math.floor(Math.random() * designSuggestions.furniture.length)]
    } else if (message.includes('light') || message.includes('lamp') || message.includes('bright')) {
      return designSuggestions.lighting[Math.floor(Math.random() * designSuggestions.lighting.length)]
    } else if (message.includes('small') || message.includes('space') || message.includes('tiny')) {
      return designSuggestions['small space'][Math.floor(Math.random() * designSuggestions['small space'].length)]
    } else if (message.includes('budget') || message.includes('money') || message.includes('cheap')) {
      return designSuggestions.budget[Math.floor(Math.random() * designSuggestions.budget.length)]
    } else if (message.includes('style') || message.includes('modern') || message.includes('traditional')) {
      return designSuggestions.style[Math.floor(Math.random() * designSuggestions.style.length)]
    } else if (message.includes('bedroom') || message.includes('sleep') || message.includes('bed')) {
      return designSuggestions.bedroom[Math.floor(Math.random() * designSuggestions.bedroom.length)]
    } else if (message.includes('kitchen') || message.includes('cooking') || message.includes('cabinets')) {
      return designSuggestions.kitchen[Math.floor(Math.random() * designSuggestions.kitchen.length)]
    } else if (message.includes('bathroom') || message.includes('shower') || message.includes('tub')) {
      return designSuggestions.bathroom[Math.floor(Math.random() * designSuggestions.bathroom.length)]
    } else if (message.includes('living room') || message.includes('lounge') || message.includes('sitting')) {
      return designSuggestions['living room'][Math.floor(Math.random() * designSuggestions['living room'].length)]
    } else if (message.includes('gaming') || message.includes('game') || message.includes('esports')) {
      return designSuggestions['gaming room'][Math.floor(Math.random() * designSuggestions['gaming room'].length)]
    } else if (message.includes('study') || message.includes('office') || message.includes('work')) {
      return designSuggestions['study room'][Math.floor(Math.random() * designSuggestions['study room'].length)]
    } else if (message.includes('tv') || message.includes('movie') || message.includes('entertainment')) {
      return designSuggestions['tv lounge'][Math.floor(Math.random() * designSuggestions['tv lounge'].length)]
    } else if (message.includes('trend') || message.includes('2024') || message.includes('latest')) {
      return designSuggestions.trending[Math.floor(Math.random() * designSuggestions.trending.length)]
    } else if (message.includes('culture') || message.includes('moroccan') || message.includes('japanese') || message.includes('zen') || message.includes('bohemian')) {
      return designSuggestions.culture[Math.floor(Math.random() * designSuggestions.culture.length)]
    } else if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! 👋 I'm here to help you create the perfect room design. I can advise on colors, furniture, lighting, room types, trending styles, and cultural designs. What would you like to know?"
    } else if (message.includes('help') || message.includes('suggestion')) {
      return "I can help with: room-specific design (bedroom, kitchen, bathroom, etc.), color schemes, furniture placement, lighting tips, trending 2024 styles, cultural designs, and budget-friendly ideas. What interests you most?"
    } else {
      return "That's an interesting question! 🤔 I can help with room-specific design, colors, furniture, lighting, trending styles, cultural themes, and budget tips. Try asking about specific rooms or design aspects!"
    }
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue)
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: botResponse,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage()
    }
  }

  const quickSuggestions = [
    "Color tips",
    "Cultural styles",
    "Furniture placement",
    "Small space ideas",
    "Budget-friendly tips",

  ]

  return (
    <>
      {/* Chat Toggle Button */}
      <button 
        className={`chat-toggle-btn ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '×' : '💬'}
      </button>

      {/* Chat Interface */}
      {isOpen && (
        <div className="chat-container">
          <div className="chat-header">
            <div className="chat-title">
              <div className="chat-avatar">🎨</div>
              <div>
                <h3>Decor Assistant</h3>
                <span className="chat-status">Online</span>
              </div>
            </div>
            <button 
              className="chat-close-btn"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`message ${message.type}`}
              >
                <div className="message-content">
                  {message.text}
                </div>
                <div className="message-time">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="message bot typing">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="quick-suggestions">
            {quickSuggestions.map((suggestion, index) => (
              <button
                key={index}
                className="suggestion-btn"
                onClick={() => {
                  setInputValue(suggestion)
                  inputRef.current?.focus()
                }}
              >
                {suggestion}
              </button>
            ))}
          </div>

          <div className="chat-input-container">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about design tips..."
              className="chat-input"
            />
            <button 
              className="send-btn"
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  )
} 