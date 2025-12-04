from flask import Flask, request, jsonify
import mysql.connector

app = Flask(__name__)

db = mysql.connector.connect(
    host="",
    user="root",
    password="",
    database=""
)
cursor = db.cursor(dictionary=True)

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

    if user['password'] != password:
        return jsonify({"message": "Incorrect password"}), 401

    return jsonify({"message": "Login successful"}), 200


if __name__ == '__main__':
    app.run(debug=True)
