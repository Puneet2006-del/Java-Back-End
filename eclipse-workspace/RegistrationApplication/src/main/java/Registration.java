

import jakarta.servlet.ServletException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;

/**
 * Servlet implementation class Registration
 */
@WebServlet("/Registration")
public class Registration extends HttpServlet {
	private static final long serialVersionUID = 1L;

	/**
	 * @see HttpServlet#service(HttpServletRequest request, HttpServletResponse response)
	 */
	public void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		String name = request.getParameter("username");
		String upassword = request.getParameter("password");
		String email = request.getParameter("email");
		String ucity = request.getParameter("city");
		
		try {
			Class.forName("com.mysql.cj.jdbc.Driver");
			String URL = "jdbc:mysql://localhost:3306/Puneet_DB";
			String USER = "root";
			String Password = "2006@Puneet";
			Connection connection = DriverManager.getConnection(URL, USER, Password);
			
			String Sql = """
                INSERT INTO personal_Info
                    (username, password, email_address, city)
                VALUES (?, ?, ?, ?)
                """;
			
			PreparedStatement statement = connection.prepareStatement(Sql);
			
			statement.setString(1, name);
			statement.setString(2, upassword);
			statement.setString(3, email);
			statement.setString(4, ucity);
			
			int rowsAffected = statement.executeUpdate();
			
			PrintWriter writer = response.getWriter();
			
			if(rowsAffected != 0) {
				writer.println("<h1>Data Inserted Successfully!</h1>");
			}else {
				writer.println("<h1>Data Insertion Failed!</h1>");
			}
			
			statement.close();
			connection.close();
			
			
		}catch(SQLException e) {
			e.printStackTrace();
		}catch(ClassNotFoundException e) {
			e.printStackTrace();
		}
		
		
	}

}
