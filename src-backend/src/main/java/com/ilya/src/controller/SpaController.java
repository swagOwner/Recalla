package com.ilya.src.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class SpaController {

    @RequestMapping(value = "/{path:^(?!api|assets)[^\\.]*}/**")
    public String spa(HttpServletRequest request) {
        return "forward:/index.html";
    }

    @RequestMapping(value = "/")
    public String root() {
        return "forward:/index.html";
    }
}