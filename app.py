from flask import Flask, request, jsonify, render_template, send_from_directory, redirect, url_for
import mysql.connector
import bcrypt
from datetime import datetime

app = Flask(__name__, template_folder='templates')

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="9259",
    database="testDatabase"
)
cursor = db.cursor(dictionary=True)

# Serve static files (CSS, JS)
@app.route('/styles.css')
def serve_css():
    return send_from_directory('templates', 'styles.css')

@app.route('/script.js')
def serve_js():
    return send_from_directory('templates', 'script.js')

# Home route - serves the login/signup page
@app.route('/')
def index():
    return render_template('index.html')

# Success page after login
@app.route('/app')
def app_page():
    return render_template('app.html')

# Register endpoint
@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()

    email = data.get('email')
    password = data.get('password')
    name = data.get('name', '')  # Optional name field

    if not email or not password:
        return jsonify({"message": "Email and password required"}), 400

    # Check if user already exists
    cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
    existing_user = cursor.fetchone()

    if existing_user:
        return jsonify({"message": "Email already registered"}), 409

    # Hash the password
    password_hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

    # Insert new user
    try:
        cursor.execute(
            "INSERT INTO users (name, email, password_hash, created_at) VALUES (%s, %s, %s, %s)",
            (name, email, password_hash.decode('utf-8'), datetime.now())
        )
        db.commit()
        return jsonify({"message": "Registration successful"}), 201
    except Exception as e:
        db.rollback()
        return jsonify({"message": "Registration failed", "error": str(e)}), 500

# Login endpoint
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"message": "Email and password required"}), 400

    cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
    user = cursor.fetchone()

    if not user:
        return jsonify({"message": "Incorrect email or password"}), 401

    # Verify the hashed password
    if not bcrypt.checkpw(password.encode('utf-8'), user['password_hash'].encode('utf-8')):
        return jsonify({"message": "Incorrect email or password"}), 401

    return jsonify({"message": "Login successful"}), 200
    

if __name__ == '__main__':
    app.run(debug=True)
