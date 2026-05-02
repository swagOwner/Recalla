package com.ilya.src;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SrcApplication {

	public static void main(String[] args) {
        Dotenv dotenv = Dotenv.configure()
                .directory("../")   // поднимаемся из src-backend в корень Recalla
                .ignoreIfMissing()
                .load();
        dotenv.entries().forEach(e ->
                System.setProperty(e.getKey(), e.getValue())
        );
        SpringApplication.run(SrcApplication.class, args);
	}

}
