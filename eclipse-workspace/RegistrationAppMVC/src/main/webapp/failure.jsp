
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Failed</title>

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
            background: linear-gradient(135deg, #ff9a9e, #fad0c4);
            padding: 20px;
        }

        .failure-container {
            width: 100%;
            max-width: 450px;
            background: rgba(255, 255, 255, 0.92);
            padding: 45px 35px;
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
        }

        .failure-icon {
            width: 85px;
            height: 85px;
            margin: 0 auto 25px;
            background: #fee2e2;
            color: #dc2626;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 45px;
            font-weight: 300;
        }

        h1 {
            color: #991b1b;
            font-size: 28px;
            margin-bottom: 15px;
        }

        .message {
            color: #6b7280;
            font-size: 15px;
            line-height: 1.7;
            margin-bottom: 15px;
        }

        .error-message {
            color: #dc2626;
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 25px;
        }

        .retry-btn {
            display: inline-block;
            text-decoration: none;
            background: #dc2626;
            color: white;
            padding: 13px 30px;
            border-radius: 10px;
            font-size: 15px;
            font-weight: 600;
            transition: 0.3s;
        }

        .retry-btn:hover {
            background: #b91c1c;
            transform: translateY(-3px);
            box-shadow: 0 8px 18px rgba(220, 38, 38, 0.25);
        }

        .footer {
            margin-top: 30px;
            color: #9ca3af;
            font-size: 12px;
        }

    </style>
</head>

<body>

    <div class="failure-container">

        <div class="failure-icon">
            &#10006;
        </div>

        <h1>Registration Failed!</h1>

        <p class="message">
            Unfortunately, we couldn't complete your registration.
            Something went wrong while processing your request.
        </p>

        <p class="error-message">
            ${empty requestScope.errorMessage
                ? 'Please try again later.'
                : requestScope.errorMessage}
        </p>

        <a href="index.jsp" class="retry-btn">
            Try Again
        </a>

        <div class="footer">
            Don't worry! You can try registering again.
        </div>

    </div>

</body>
</html>
