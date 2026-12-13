
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Successful</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', sans-serif;
        }

        body {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(135deg, #d4fc79, #96e6a1);
            padding: 20px;
        }

        .success-container {
            width: 100%;
            max-width: 450px;
            background: rgba(255, 255, 255, 0.9);
            padding: 45px 35px;
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
        }

        .success-icon {
            width: 85px;
            height: 85px;
            margin: 0 auto 25px;
            background: #dcfce7;
            color: #16a34a;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 45px;
        }

        h1 {
            color: #166534;
            font-size: 28px;
            margin-bottom: 15px;
        }

        .welcome {
            color: #374151;
            font-size: 17px;
            margin-bottom: 12px;
        }

        .message {
            color: #6b7280;
            font-size: 14px;
            line-height: 1.7;
            margin-bottom: 30px;
        }

        .username {
            color: #15803d;
            font-weight: 700;
        }

        .home-btn {
            display: inline-block;
            text-decoration: none;
            background: #16a34a;
            color: white;
            padding: 13px 30px;
            border-radius: 10px;
            font-size: 15px;
            font-weight: 600;
            transition: 0.3s;
        }

        .home-btn:hover {
            background: #15803d;
            transform: translateY(-3px);
            box-shadow: 0 8px 18px rgba(22, 163, 74, 0.25);
        }

        .footer {
            margin-top: 30px;
            color: #9ca3af;
            font-size: 12px;
        }
    </style>
</head>

<body>

    <div class="success-container">

        <div class="success-icon">
            &#10003;
        </div>

        <h1>Registration Successful!</h1>

        <p class="welcome">
            Welcome, 
            <span class="username">
                ${empty sessionScope.name ? 'User' : sessionScope.name}
            </span>!
        </p>

        <p class="message">
            Your account has been successfully created.
            We're glad to have you with us!
            You can now proceed and explore our platform.
        </p>

        <a href="index.jsp" class="home-btn">
            Go to Home
        </a>

        <div class="footer">
            Thank you for registering with us.
        </div>

    </div>

</body>
</html>
