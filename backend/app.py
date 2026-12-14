from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_mysqldb import MySQL
import config

app = Flask(__name__)
CORS(app)

app.config['MYSQL_HOST'] = config.MYSQL_HOST
app.config['MYSQL_USER'] = config.MYSQL_USER
app.config['MYSQL_PASSWORD'] = config.MYSQL_PASSWORD
app.config['MYSQL_DB'] = config.MYSQL_DB

mysql = MySQL(app)

# Register
@app.route('/register', methods=['POST'])
def register():

    data = request.get_json()

    username = data['username']
    password = data['password']

    cur = mysql.connection.cursor()

    cur.execute(
        "INSERT INTO users(username,password) VALUES(%s,%s)",
        (username,password)
    )

    mysql.connection.commit()
    cur.close()

    return jsonify({"message":"User Registered"})


# Login
@app.route('/login', methods=['POST'])
def login():

    data = request.get_json()

    username = data['username']
    password = data['password']

    cur = mysql.connection.cursor()

    cur.execute(
        "SELECT * FROM users WHERE username=%s AND password=%s",
        (username,password)
    )

    user = cur.fetchone()

    cur.close()

    if user:
        return jsonify({
            "success":True,
            "username":username
        })

    return jsonify({
        "success":False
    })


if __name__ == '__main__':
    app.run(debug=True)