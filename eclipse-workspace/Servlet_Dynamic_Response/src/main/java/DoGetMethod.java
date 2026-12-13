

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/DoGetMethod")
public class DoGetMethod extends HttpServlet {
	private static final long serialVersionUID = 1L;

	
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		System.out.println("Control in servlet controller");
		String name = request.getParameter("username");
		String city = request.getParameter("city");
		
		
		if(name.equals("Puneet") && city.equals("New Delhi")) {
			System.out.println("Admin is logged in!");
		}else {
			System.out.println("Employee logged in!");
		}
//		response.getWriter().append("Served at: ").append(request.getContextPath());
	}

}
