package tn.esprit.apigatway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.cloud.gateway.route.RouteLocator;

@SpringBootApplication
public class ApiGatwayApplication {

	public static void main(String[] args) {
		SpringApplication.run(ApiGatwayApplication.class, args);
	}



	@Bean
	public RouteLocator gatewayroutes(RouteLocatorBuilder builder) {
		return builder.routes()
				.route(r -> r.path("/resources/**")
						.uri("lb://ressources"))  // Remove any spaces or tabs here
				.build();
	}

}
