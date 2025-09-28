#!/usr/bin/env python3
"""
Recipe Finder Web App Server
============================
A simple HTTP server to serve the Recipe Finder static web application.

Usage:
    python app.py

The server will start on port 5000 and serve the Recipe Finder app.
Open your browser and visit: http://localhost:5000
"""

import http.server
import socketserver
import os
import sys
from pathlib import Path

# Configuration
PORT = 5000
HOST = "0.0.0.0"  # Allow connections from any IP (required for Replit)

def main():
    """Start the Recipe Finder web server."""
    
    # Change to the directory containing this script
    app_dir = Path(__file__).parent
    os.chdir(app_dir)
    
    # Verify required files exist
    required_files = ['index.html', 'styles.css', 'script.js']
    missing_files = [f for f in required_files if not Path(f).exists()]
    
    if missing_files:
        print(f"❌ Error: Missing required files: {', '.join(missing_files)}")
        print("Make sure you're running this script from the Recipe Finder directory.")
        sys.exit(1)
    
    # Create HTTP server
    handler = http.server.SimpleHTTPRequestHandler
    
    try:
        with socketserver.TCPServer((HOST, PORT), handler) as httpd:
            print("🍽️  Recipe Finder Web App")
            print("=" * 40)
            print(f"✅ Server started successfully!")
            print(f"🌐 Local URL: http://localhost:{PORT}")
            print(f"📱 Open your browser and visit the URL above")
            print("🛑 Press Ctrl+C to stop the server")
            print("=" * 40)
            
            # Start serving requests
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n\n🛑 Server stopped by user")
        print("👋 Thanks for using Recipe Finder!")
        
    except OSError as e:
        if e.errno == 98:  # Address already in use
            print(f"❌ Error: Port {PORT} is already in use")
            print("Try stopping other servers or use a different port")
        else:
            print(f"❌ Error starting server: {e}")
        sys.exit(1)
        
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()