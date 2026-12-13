import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;

@WebServlet("/firstServlet")
public class firstServletApp extends HttpServlet {
	
	public firstServletApp() {
		System.out.println("Servlet object is created internally by the container");
	}
	
	private static final long serialVersionUID = 1L;

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		String name = request.getParameter("username");
		String city = request.getParameter("city");
		
		System.out.println("Name " + name + " City " + city);
		
		response.sendRedirect("/Servlet_Dynamic_Response/success.jsp");
//		
//		PrintWriter writer = response.getWriter();
//		
//		writer.println("Hello " + name);
//		writer.println("You are from " + city);
//		
//		writer.close();
	}
	
}
