<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <!-- tells the browser to UTF-8 encoding , supports most characters and symbols worldwide -->

        <!-- Ensures the page scales correctly on mobile (responsive design) -->
         <!-- ensures that webpage adapts to different devices with many screen sizes -->
          <!-- page width matches the device screen width and sets the initial zoom to 100% -->
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Energy tracker</title>
        <!-- title u see when bookmarking the page -->
        <meta name="theme-color" content="#6366f1">
        <!-- colors -->
        <link rel="manifest" href="manifest.json">
        <!-- web app manifest describes ur app when installed as progressive web app -->
         <!-- needed for app like native  -->

<!-- whatever includes in styles it is CSS -->
 <!-- allowed for copy and paste only this part  -->
<style> 

* {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Times New Roman', Times, serif; /* CHANGED: Times New Roman font */
            background: linear-gradient(135deg, #f4f6f6 0%, #b1bdc3 50%, #acb9bf 100%);
            min-height: 100vh;
            color: #000000; /* CHANGED: All text in black */
            overflow-x: hidden;
            position: relative;
        }

        /* Animated background with floating orbs */
        body::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: 
                radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.12) 0%, transparent 50%),
                radial-gradient(circle at 75% 75%, rgba(172, 185, 191, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(244, 246, 246, 0.1) 0%, transparent 50%);
            animation: etherealDrift 20s ease-in-out infinite alternate;
            pointer-events: none;
            z-index: -1;
        }

        @keyframes etherealDrift {
            0% { transform: translate(-30px, -30px) rotate(0deg) scale(1); }
            100% { transform: translate(30px, 30px) rotate(3deg) scale(1.1); }
        }

        /* Floating particles */
        .particle {
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            pointer-events: none;
            animation: float-particle 8s linear infinite;
            z-index: 1;
        }

        @keyframes float-particle {
            0% {
                transform: translateY(100vh) translateX(0px);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) translateX(50px);
                opacity: 0;
            }
        }

        .app {
            max-width: 440px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(24px);
            border: 1px solid rgba(177, 189, 195, 0.5);
            min-height: 100vh;
            position: relative;
            box-shadow: 
                0 20px 60px rgba(172, 185, 191, 0.1),
                0 0 0 1px rgba(255, 255, 255, 0.2),
                inset 0 1px 0 rgba(255, 255, 255, 0.6);
        }

        /* Sophisticated Header */
        .header {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.6), rgba(244, 246, 246, 0.3));
            backdrop-filter: blur(32px);
            border-bottom: 1px solid rgba(177, 189, 195, 0.3);
            color: #000000; /* CHANGED: Black text */
            padding: 40px 28px 32px;
            text-align: center;
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 8px 40px rgba(172, 185, 191, 0.08);
        }

        .header h1 {
            font-size: 32px;
            font-weight: 800;
            margin-bottom: 8px;
            color: #000000; /* CHANGED: Black text */
            letter-spacing: -0.03em;
            text-shadow: 0 4px 20px rgba(172, 185, 191, 0.2);
        }

        .header p {
            opacity: 0.85;
            font-size: 16px;
            font-weight: 500;
            color: #000000; /* CHANGED: Black text */
            letter-spacing: 0.02em;
        }

        /* Content Area */
        .content {
            padding: 32px 24px;
            padding-bottom: 140px;
        }

        /* Enhanced Add Friend Form */
        .add-friend {
            background: rgba(255, 255, 255, 0.5);
            backdrop-filter: blur(24px);
            border: 1px solid rgba(177, 189, 195, 0.6);
            border-radius: 28px;
            padding: 32px 28px;
            margin-bottom: 32px;
            box-shadow: 
                0 20px 50px rgba(172, 185, 191, 0.08),
                0 0 0 1px rgba(255, 255, 255, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.7);
            transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
            position: relative;
            overflow: hidden;
        }

        .add-friend::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(177, 189, 195, 0.3), transparent);
            transition: left 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .add-friend:hover {
            transform: translateY(-6px);
            box-shadow: 
                0 32px 80px rgba(172, 185, 191, 0.12),
                0 0 0 1px rgba(255, 255, 255, 0.4),
                inset 0 1px 0 rgba(255, 255, 255, 0.8);
        }

        .add-friend:hover::after {
            left: 100%;
        }

        /* Refined Input Styles */
        .input-group {
            display: flex;
            gap: 16px;
            margin-bottom: 32px; /* REDUCED: From 40px to 32px */
        }

        .friend-input {
            flex: 1;
            padding: 20px 24px;
            border: 2px solid rgba(177, 189, 195, 0.4);
            border-radius: 20px;
            font-size: 17px;
            font-weight: 500;
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(16px);
            transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            color: #000000; /* CHANGED: Black text */
            box-shadow: inset 0 2px 4px rgba(172, 185, 191, 0.06);
            font-family: 'Times New Roman', Times, serif; /* CHANGED: Times New Roman */
            margin-bottom: 12px; /* REDUCED: From 24px to 16px */
        }

        .friend-input:focus {
            outline: none;
            border-color: rgba(172, 185, 191, 0.4);
            background: rgba(255, 255, 255, 0.8);
            transform: scale(1.02);
            box-shadow: 
                0 0 0 4px rgba(177, 189, 195, 0.2),
                0 20px 40px rgba(172, 185, 191, 0.1),
                inset 0 2px 4px rgba(172, 185, 191, 0.06);
        }

        .friend-input::placeholder {
            color: rgba(0, 0, 0, 0.6); /* CHANGED: Black placeholder */
            font-weight: 400;
        }

        /* Elegant Energy Selector */
        .energy-selector {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 16px;
            margin-bottom: 14px;
            margin-top: 12px; /* REDUCED: From 20px to 12px */
        }

        .energy-btn {
            aspect-ratio: 1;
            border: 2px solid rgba(179, 179, 179, 0.4);
            border-radius: 20px;
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(16px);
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            font-size: 20px; /* CHANGED: Reduced emoji size for spacing */
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 8px 24px rgba(43, 43, 43, 0.06),
                inset 0 1px 0 rgba(255, 255, 255, 0.8);
        }

        .energy-btn::before {
            content: '';
            position: absolute;
            inset: 0;
            background: var(--energy-gradient);
            opacity: 0;
            transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            z-index: -1;
        }

        .energy-btn:hover:not(.selected) {
            transform: scale(1.05) translateY(-2px);
            border-color: rgba(43, 43, 43, 0.3);
            box-shadow: 
                0 16px 40px rgba(43, 43, 43, 0.12),
                inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        .energy-btn.selected {
            color: #FFFFFF;
            border-color: transparent;
            transform: scale(1.08) translateY(-4px);
            box-shadow: 
                0 20px 50px var(--energy-shadow),
                0 0 0 4px var(--energy-ring);
            text-shadow: 0 2px 8px rgba(43, 43, 43, 0.3);
        }

        .energy-btn.selected::before {
            opacity: 1;
        }

        /* Enhanced energy level gradients */
        .energy-btn:nth-child(1) {
            --energy-gradient: linear-gradient(135deg, #acb9bf 0%, #b1bdc3 100%);
            --energy-shadow: rgba(172, 185, 191, 0.4);
            --energy-ring: rgba(172, 185, 191, 0.2);
        }

        .energy-btn:nth-child(2) {
            --energy-gradient: linear-gradient(135deg, #b1bdc3 0%, #f4f6f6 100%);
            --energy-shadow: rgba(177, 189, 195, 0.4);
            --energy-ring: rgba(177, 189, 195, 0.2);
        }

        .energy-btn:nth-child(3) {
            --energy-gradient: linear-gradient(135deg, #f4f6f6 0%, #ffffff 100%);
            --energy-shadow: rgba(244, 246, 246, 0.4);
            --energy-ring: rgba(244, 246, 246, 0.2);
        }

        .energy-btn:nth-child(4) {
            --energy-gradient: linear-gradient(135deg, #ffffff 0%, #f4f6f6 100%);
            --energy-shadow: rgba(255, 255, 255, 0.4);
            --energy-ring: rgba(255, 255, 255, 0.2);
        }

        .energy-btn:nth-child(5) {
            --energy-gradient: linear-gradient(135deg, #acb9bf 0%, #ffffff 100%);
            --energy-shadow: rgba(172, 185, 191, 0.4);
            --energy-ring: rgba(172, 185, 191, 0.2);
        }

        /* Premium Add Button */
        .add-btn {
            width: 100%;
            padding: 22px 28px;
            background: linear-gradient(135deg, #acb9bf 0%, #b1bdc3 100%);
            color: #ffffff;
            border: none;
            border-radius: 20px;
            font-size: 17px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            position: relative;
            overflow: hidden;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            box-shadow: 
                0 16px 40px rgba(172, 185, 191, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.2);
            font-family: 'Times New Roman', Times, serif; /* CHANGED: Times New Roman */
        }

        .add-btn::before {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, #b1bdc3 0%, #acb9bf 100%);
            opacity: 0;
            transition: opacity 0.4s ease;
        }

        .add-btn:hover {
            transform: translateY(-4px);
            box-shadow: 
                0 24px 60px rgba(172, 185, 191, 0.4),
                0 0 0 1px rgba(255, 255, 255, 0.1);
        }

        .add-btn:hover::before {
            opacity: 1;
        }

        .add-btn:active {
            transform: translateY(-2px);
        }

        /* Sophisticated Friends List */
        .friends-list {
            display: grid;
            gap: 24px;
        }

        /* Premium Friend Cards */
        .friend-card {
            background: rgba(255, 255, 255, 0.5);
            backdrop-filter: blur(24px);
            border: 1px solid rgba(212, 212, 212, 0.6);
            border-radius: 28px;
            padding: 32px 28px;
            transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 20px 50px rgba(43, 43, 43, 0.08),
                0 0 0 1px rgba(255, 255, 255, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.7);
        }

        .friend-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 3px;
            background: linear-gradient(90deg, #2B2B2B, #B3B3B3, #D4D4D4, #FFFFFF, #2B2B2B);
            transition: left 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .friend-card:hover {
            transform: translateY(-12px);
            box-shadow: 
                0 32px 80px rgba(43, 43, 43, 0.15),
                0 0 0 1px rgba(255, 255, 255, 0.4),
                inset 0 1px 0 rgba(255, 255, 255, 0.8);
        }

        .friend-card:hover::before {
            left: 0;
        }

        .friend-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
        }

        .friend-name {
            font-size: 24px;
            font-weight: 800;
            color: #000000; /* CHANGED: Black text */
            letter-spacing: -0.02em;
            text-shadow: 0 2px 8px rgba(255, 255, 255, 0.1);
        }

        .hangout-count {
            background: linear-gradient(135deg, #2B2B2B, #B3B3B3);
            color: #FFFFFF;
            padding: 12px 20px;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 700;
            box-shadow: 
                0 8px 24px rgba(43, 43, 43, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.2);
            letter-spacing: 0.5px;
            text-transform: uppercase;
            font-family: 'Times New Roman', Times, serif; /* CHANGED: Times New Roman */
        }

        /* Refined Energy History */
        .energy-history {
            display: flex;
            gap: 8px;
            margin-bottom: 24px;
            flex-wrap: wrap;
        }

        .energy-dot {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px; /* CHANGED: Reduced emoji size for better spacing */
            font-weight: 700;
            transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            cursor: pointer;
            border: 3px solid rgba(177, 189, 195, 0.3);
            box-shadow: 
                0 8px 24px rgba(172, 185, 191, 0.1),
                inset 0 1px 0 rgba(255, 255, 255, 0.6);
            color: #ffffff;
            text-shadow: 0 1px 3px rgba(172, 185, 191, 0.3);
        }

        .energy-dot:hover {
            transform: scale(1.4) translateY(-4px);
            box-shadow: 
                0 16px 40px rgba(172, 185, 191, 0.2),
                inset 0 1px 0 rgba(255, 255, 255, 0.7);
            z-index: 10;
            border-color: rgba(255, 255, 255, 0.4);
        }

        /* Enhanced Energy Average */
        .energy-average {
            text-align: center;
            font-size: 20px;
            font-weight: 800;
            padding: 20px 24px;
            border-radius: 20px;
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(177, 189, 195, 0.4);
            color: #000000; /* CHANGED: Black text */
            letter-spacing: 0.5px;
            text-transform: uppercase;
            box-shadow: 
                0 12px 32px rgba(172, 185, 191, 0.08),
                inset 0 1px 0 rgba(255, 255, 255, 0.8);
            font-family: 'Times New Roman', Times, serif; /* CHANGED: Times New Roman */
        }

        /* Refined Energy Level Colors */
        .energy-1 { 
            background: linear-gradient(135deg, #acb9bf 0%, #b1bdc3 100%);
        }
        .energy-2 { 
            background: linear-gradient(135deg, #b1bdc3 0%, #f4f6f6 100%);
        }
        .energy-3 { 
            background: linear-gradient(135deg, #f4f6f6 0%, #ffffff 100%);
        }
        .energy-4 { 
            background: linear-gradient(135deg, #ffffff 0%, #f4f6f6 100%);
        }
        .energy-5 { 
            background: linear-gradient(135deg, #acb9bf 0%, #ffffff 100%);
        }

        /* Floating Stats with Enhanced Glassmorphism */
        .floating-stats {
            position: fixed;
            bottom: 40px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(32px);
            border: 1px solid rgba(177, 189, 195, 0.4);
            padding: 24px 36px;
            border-radius: 60px;
            box-shadow: 
                0 20px 60px rgba(172, 185, 191, 0.15),
                0 0 0 1px rgba(255, 255, 255, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.8);
            font-weight: 700;
            color: #000000; /* CHANGED: Black text */
            animation: elegantFloat 6s ease-in-out infinite;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            font-size: 15px;
            font-family: 'Times New Roman', Times, serif; /* CHANGED: Times New Roman */
        }

        @keyframes elegantFloat {
            0%, 100% { 
                transform: translateX(-50%) translateY(0px) scale(1); 
                box-shadow: 
                    0 20px 60px rgba(172, 185, 191, 0.15),
                    0 0 0 1px rgba(255, 255, 255, 0.3),
                    inset 0 1px 0 rgba(255, 255, 255, 0.8);
            }
            50% { 
                transform: translateX(-50%) translateY(-12px) scale(1.02); 
                box-shadow: 
                    0 32px 80px rgba(172, 185, 191, 0.2),
                    0 0 0 1px rgba(255, 255, 255, 0.4),
                    inset 0 1px 0 rgba(255, 255, 255, 0.9);
            }
        }

        /* Elegant Empty State */
        .empty-state {
            text-align: center;
            padding: 80px 24px;
            color: rgba(0, 0, 0, 0.8); /* CHANGED: Black text */
        }

        .empty-state h3 {
            font-size: 28px;
            font-weight: 800;
            margin-bottom: 16px;
            color: #000000; /* CHANGED: Black text */
            letter-spacing: -0.02em;
            text-shadow: 0 4px 20px rgba(255, 255, 255, 0.1);
        }

        .empty-state p {
            font-size: 18px;
            color: rgba(0, 0, 0, 0.7); /* CHANGED: Black text */
            line-height: 1.7;
            font-weight: 500;
        }

        /* Premium Install Prompt */
        .install-prompt {
            background: linear-gradient(135deg, #acb9bf 0%, #b1bdc3 100%);
            color: #ffffff;
            padding: 24px 28px;
            text-align: center;
            position: sticky;
            top: 0;
            z-index: 200;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            font-weight: 700;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            box-shadow: 0 8px 32px rgba(172, 185, 191, 0.3);
            font-family: 'Times New Roman', Times, serif; /* CHANGED: Times New Roman */
        }

        .install-prompt:hover {
            background: linear-gradient(135deg, #b1bdc3 0%, #f4f6f6 100%);
            transform: translateY(-2px);
            box-shadow: 0 16px 50px rgba(172, 185, 191, 0.4);
        }

        /* NEW: Delete button styles */
        .delete-btn {
            background: linear-gradient(135deg, #ff4757, #ff3838);
            color: white;
            border: none;
            border-radius: 12px;
            padding: 8px 16px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-left: 12px;
            font-family: 'Times New Roman', Times, serif;
        }

        .delete-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 8px 24px rgba(255, 71, 87, 0.3);
        }

        /* NEW: Analysis sections */
        .analysis-section {
            background: rgba(255, 255, 255, 0.5);
            backdrop-filter: blur(24px);
            border: 1px solid rgba(177, 189, 195, 0.6);
            border-radius: 28px;
            padding: 32px 28px;
            margin-bottom: 32px;
            box-shadow: 
                0 20px 50px rgba(172, 185, 191, 0.08),
                0 0 0 1px rgba(255, 255, 255, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.7);
        }

        .analysis-title {
            font-size: 20px;
            font-weight: 800;
            color: #000000;
            margin-bottom: 16px;
            text-align: center;
            font-family: 'Times New Roman', Times, serif;
        }

        .analysis-content {
            font-size: 16px;
            color: #000000;
            line-height: 1.6;
            text-align: center;
            font-family: 'Times New Roman', Times, serif;
        }

        /* NEW: Shake animation for invalid input */
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }

        /* Utility Classes */
        .hidden {
            display: none;
        }

        /* Enhanced Animations */
        @keyframes celebrate {
            0% { 
                transform: translate(-50%, -50%) scale(0) rotate(0deg); 
                opacity: 1; 
            }
            50% { 
                transform: translate(-50%, -50%) scale(2.5) rotate(180deg); 
                opacity: 1; 
            }
            100% { 
                transform: translate(-50%, -50%) scale(0) rotate(360deg); 
                opacity: 0; 
            }
        }

        .celebration {
            position: fixed;
            font-size: 80px;
            z-index: 1000;
            pointer-events: none;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            animation: celebrate 2s cubic-bezier(0.23, 1, 0.32, 1) forwards;
            filter: drop-shadow(0 8px 32px rgba(0, 0, 0, 0.3));
        }

        /* Micro-interactions */
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
        }

        .pulse {
            animation: pulse 2s ease-in-out infinite;
        }

        /* Responsive Design */
        @media (max-width: 480px) {
            .app {
                margin: 0;
                max-width: 100%;
                border-radius: 0;
            }
            
            .content {
                padding: 24px 20px;
            }
            
            .add-friend,
            .friend-card {
                padding: 28px 24px;
                border-radius: 24px;
            }
            
            .header {
                padding: 32px 24px 28px;
            }
            
            .floating-stats {
                bottom: 24px;
                padding: 20px 28px;
            }
        }

        /* Dark mode support */
        @media (prefers-color-scheme: dark) {
            body {
                background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            }
            
            .app {
                background: rgba(0, 0, 0, 0.4);
                border-color: rgba(255, 255, 255, 0.08);
            }
            
            .add-friend,
            .friend-card {
                background: rgba(0, 0, 0, 0.3);
                border-color: rgba(255, 255, 255, 0.08);
            }
            
            .friend-input {
                background: rgba(0, 0, 0, 0.2);
                color: #f1f5f9;
                border-color: rgba(255, 255, 255, 0.08);
            }
        }

</style>

    </head>

<!-- all things inside visible content of your webpage -->
    <body>
        <!-- html structure  -->
         <!-- main container that holds the entire app UI -->
        <div class="app">
      <div id="installPrompt" class="install-prompt hidden">
        Tap here to install as an app!
       </div>
       <!-- banner to tell that here is an app to install for u -->

       <!-- describe the title and header . like a page display -->
       <div class="header">
        <h1>Friends energy tracker</h1>
        <p>Track your vibes with friends</p>
       </div>

<div class="content">
    <div class="add-friend">
        <input type="text" id="friendName" class="friend-input"
        placeholder="Friend's name" maxlength="20">

    <!-- // 😤 😕 🙂 😇 😁 -->
    <div class="energy-selector" id="energySelector">
        <div class="energy-btn" data-energy="1">😤</div>
        <div class="energy-btn" data-energy="2">😕</div>
        <div class="energy-btn" data-energy="3">🙂</div>
        <div class="energy-btn" data-energy="4">😇</div>
        <div class="energy-btn" data-energy="5">😁</div>
    </div>
    <button class="add-btn" id="addButton">Add Hangout</button>
</div>

<!-- Analysis section -->
<div id="bestFriendAnalysis" class="analysis-section hidden">
    <div class="analysis-title">🎯 Who Should You Hangout With Most?</div>
    <div class="analysis-content" id="bestFriendContent"></div>
</div>

<div id="dangerAnalysis" class="analysis-section hidden">
    <div class="analysis-title">⚠️ Who is Dangerous for Your Future</div>
    <div class="analysis-content" id="dangerContent"></div>
</div>

<!-- display the list of tracked friends and hangouts -->
 <!-- initially shows an empty message until data is added -->
<div id="friendsList" class="friends-list">
    <div class="empty-state">
        <h3>No friends tracked yet!</h3>
        <p>Add your first hangout above to get started</p>
    </div>
</div>

        </div>

<!-- a small floating widget that shows the number of hangouts tracked -->
 <!-- id = "totalhangouts" where js will dynamically updates the number -->
        <div id="floatingStats" class="floating-stats hidden">
            📊 Total hangouts: <span id="totalHangouts">0</span>
        </div>

<script>

// Data storage 
// loads previously stored data from 'friendsDate' if not present returns {}
let friends = JSON.parse(localStorage.getItem('friendsData') || '{}');
let selectedEnergy = null;

// PWA install
let deferredPrompt;
const installPrompt = document.getElementById('installPrompt');

window.addEventListener('beforeinstallprompt', (e)=>{
    e.preventDefault();
    deferredPrompt = e;
    installPrompt.classList.remove('hidden');
});

installPrompt?.addEventListener('click', async() => {
    if(deferredPrompt){
        deferredPrompt.prompt();
        const {outcome} = await deferredPrompt.userChoice;
        deferredPrompt = null;
        installPrompt.classList.add('hidden');
    }
});
// shows own install UI
// stores the event in deferred prompt

////////////////////////////////////

// Energy selector 
document.querySelectorAll('.energy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.energy-btn').forEach(b=> b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedEnergy = parseInt(btn.dataset.energy,10);
    });
});
// adds a clickhandler to energy button
// clears the previous energy , increases the numeric value of the clicked one

// Add hangout function
function addHangout(){
    const nameInput = document.getElementById('friendName');
    const name = nameInput.value.trim();

    if(!name || selectedEnergy === null){
        //little  shake animation if the data is invalid
        const addBtn = document.getElementById('addButton');
        addBtn.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => addBtn.style.animation = '',500);
        return;
    }

    if(!friends[name]){
        friends[name] = {hangouts: [], energyLevels: []};
    }

    friends[name].hangouts.push(new Date().toISOString());
    friends[name].energyLevels.push(selectedEnergy);

    // Keep only last 50 hangouts (was 20 in comment but 50 in code)
    if(friends[name].hangouts.length > 50){
        friends[name].hangouts = friends[name].hangouts.slice(-50);
        friends[name].energyLevels = friends[name].energyLevels.slice(-50);
    }

    localStorage.setItem('friendsData', JSON.stringify(friends));

    // Reset form  [or ] reset UI
    nameInput.value = '';
    selectedEnergy = null;
    document.querySelectorAll('.energy-btn').forEach(b=>b.classList.remove('selected'));

    // celebration effect + rerender in the bottom
    celebrate();
    
    renderFriends();
}
// validates input (must have name and an energy picked)
// initialized friend bucket if first time
// adds a timestamp and energy value
// caps the hangouts to 50
// persists to localstorage , resets the form , fires a "celebrate effect" , and re-renders
///////////////////////

// Add button event listener
document.getElementById('addButton').addEventListener('click', addHangout);
// button for add hangout

// enter key support
document.getElementById('friendName').addEventListener('keydown', (e) =>{
    if(e.key === 'Enter') addHangout();
});

// Delete friend function
function deleteFriend(friendName){
    if(confirm(`Are you sure you want to delete all data for ${friendName}?`)){
        delete friends[friendName];
        localStorage.setItem('friendsData',JSON.stringify(friends));
        renderFriends();
    }
}
// This function removes a friend from the system :
// shows a confirmation to prevent accidental deletions
// removes the friend from the friends object and use the delete operator to delete the friend
// update localStorage to persist the change
// call renderfrined to refresh the UI

// Analysis functions 
// calculates scores for each friend
function analyzeWhoToHangoutWith(){
    const friendEntries = Object.entries(friends);
    if(friendEntries.length === 0) return '';

    // calculate average energy and frequency for each friend
    // calculating total hangouts and recent hangouts(within 30 days)
    // score formula -> avgEnergy * 2 + recentHangouts
    // return the friend with the highest score
    const analysis = friendEntries.map(([name , data]) => {
        const avgEnergy = data.energyLevels.reduce((a,b) => a+b,0)/data.energyLevels.length;
        const frequency = data.hangouts.length;
        const recentHangouts = data.hangouts.filter(hangout => {
            const hangoutDate = new Date(hangout);
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate()-30);
            return hangoutDate > thirtyDaysAgo;
        }).length;

        return{name , avgEnergy , frequency , recentHangouts , score: avgEnergy*2 + recentHangouts};
    });
    
    analysis.sort((a,b) => b.score - a.score);
    const best = analysis[0];

    return `${best.name} is your best choice! They have an average energy of ${best.avgEnergy.toFixed(1)} and you've had ${best.recentHangouts} recent hangouts. Their positive energy score is ${best.score.toFixed(1)}.`;
}

// analyzing friends who might be emotionally draining you
// calculating average energy levels and percentage low-energy hangouts
// flagging the friends with average energy level< 2.5 , total hangouts more than 3 , >60% low energy hangouts
// warning about the most concerning relationship
function analyzeDangerousFriends(){
    const friendEntries = Object.entries(friends);
    if(friendEntries.length === 0) return '';

    // find friends with consistently low energy
    const dangerousAnalysis = friendEntries.map(([name , data]) => {
        const avgEnergy = data.energyLevels.reduce((a,b) => a + b,0)/data.energyLevels.length;
        const lowEnergyCount = data.energyLevels.filter(energy => energy <= 2).length;
        const lowEnergyPercentage = (lowEnergyCount/data.energyLevels.length) * 100;

        return { name , avgEnergy , lowEnergyPercentage , frequency: data.hangouts.length};
    });

    const dangerous = dangerousAnalysis.filter(friend =>
        friend.avgEnergy < 2.5 && friend.lowEnergyPercentage > 60 && friend.frequency >= 3
    );

    if(dangerous.length === 0){
        return 'Great news!  None of your friends show concerning energy patterns.Keep enjoying positive relationships!';
    }

    dangerous.sort((a,b) => a.avgEnergy - b.avgEnergy);
    const mostDangerous = dangerous[0];

    return `${mostDangerous.name} might be draining your energy. Their average energy is ${mostDangerous.avgEnergy.toFixed(1)} and ${mostDangerous.lowEnergyPercentage.toFixed(1)}% of your hangouts were low energy. Consider limiting time with them.`;
}

// render friends list
function renderFriends(){
    const friendsList = document.getElementById('friendsList');
    const bestFriendAnalysis = document.getElementById('bestFriendAnalysis');
    const dangerAnalysis = document.getElementById('dangerAnalysis');

    if(Object.keys(friends).length === 0){
        friendsList.innerHTML = `
        <div class="empty-state">
            <h3>No friends tracked yet!</h3>
            <p>Add your first hangout above to get started</p>
        </div>
        `;
        document.getElementById('floatingStats').classList.add('hidden');
        bestFriendAnalysis.classList.add('hidden');
        dangerAnalysis.classList.add('hidden');
        return;
    }

    // Show analysis sections when there are friends
    bestFriendAnalysis.classList.remove('hidden');
    dangerAnalysis.classList.remove('hidden');
    document.getElementById('bestFriendContent').textContent = analyzeWhoToHangoutWith();
    document.getElementById('dangerContent').textContent = analyzeDangerousFriends();

    // sort friends by most recent hangout
    const sortedFriends = Object.entries(friends).sort((a,b) => {
        const lastA = new Date(a[1].hangouts[a[1].hangouts.length - 1] || 0);
        const lastB = new Date(b[1].hangouts[b[1].hangouts.length - 1] || 0);
        return lastB - lastA;
    });

    friendsList.innerHTML = sortedFriends.map(([name, data]) => {
        const avgEnergy = (data.energyLevels.reduce((a,b) => a+b,0)/data.energyLevels.length).toFixed(1);
        const energyEmojis = ['', '😤', '😕', '🙂', '😇', '😁'];

        // sanitized code 
        // UI for delete button in 5 and 7th line
        return `
        <div class="friend-card">
            <div class="friend-header">
                <div class="friend-name">${name.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</div>
                <div style="display: flex; align-items: center;">
                    <div class="hangout-count">${data.hangouts.length} hangouts</div>
                    <button class="delete-btn" onclick="deleteFriend('${name.replace(/'/g, "\\'")}')">Delete</button>
                </div>
            </div>
            <div class="energy-history">
                ${data.energyLevels.slice(-10).map(energy => 
                `<div class="energy-dot energy-${energy}" title="Energy level ${energy}">${energyEmojis[energy]}</div>`
                ).join('')}
            </div>
            <div class="energy-average energy-${Math.round(avgEnergy)}">
                Average Energy: ${avgEnergy} ${energyEmojis[Math.round(avgEnergy)]}
            </div>
        </div>
        `;
    }).join('');

    // update floating stats
    const totalHangouts = Object.values(friends).reduce((sum , friend) => sum + friend.hangouts.length ,0 );
   document.getElementById('totalHangouts').textContent = totalHangouts;
   document.getElementById('floatingStats').classList.remove('hidden');
}
// empty state : shows the friendly message and hides the floating stats
// otherwise sorts friends with the most recent hangout
// for each friend show these : 1.name 2.hangout count 3.last 10 energy entries 4.average energy rounded and labeled

///////////////////////////

// celebration effect
function celebrate() {
    const celebrations = ['🎉', '✨', '🌟', '💫', '🎊'];
    const emoji = celebrations[Math.floor(Math.random() * celebrations.length)];

    const celebEl = document.createElement('div');
    celebEl.textContent = emoji;  // safer than innerHTML
    celebEl.className = 'celebration';
    document.body.appendChild(celebEl);
    setTimeout(() => celebEl.remove(), 2000);
}

// Initialize app
renderFriends();

// service worker registration for offline/PWA features
if('serviceWorker' in navigator){
    navigator.serviceWorker.register('sw.js');
}

// summary for the js code:
// single page tracker to track energy levels
// pick an "energy"(1 to 5) to hangout with a friend
// persist it in local storage under the key friendsData
// render a list of friends with recent energy history + average
// show a little PWA toggle to install the app and confetti style celebration
// register a service worker (sw.js) for offline services and PWA
</script>
    
    </body>
    
</html>