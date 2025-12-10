from flask import Flask, jsonify
import secrets
import string

app = Flask(__name__)
from flask_cors import CORS
CORS(app)

@app.route('/api/v1/generate', methods=['GET'])
def generate_password():
    chars = string.ascii_letters + string.digits + string.punctuation
    password = ''.join(secrets.choice(chars) for _ in range(16))
    return jsonify({'password': password})

if __name__ == '__main__':
    app.run(debug=True, port=5001)