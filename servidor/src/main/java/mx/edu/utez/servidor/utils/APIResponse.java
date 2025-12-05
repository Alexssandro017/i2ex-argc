package mx.edu.utez.servidor.utils;

import java.util.HashMap;
import java.util.Map;

public class APIResponse {

    public static Map<String, Object> success(Object data, String message) {
        Map<String, Object> response = new HashMap<>();
        response.put("data", data);
        response.put("message", message);
        response.put("status", "success");
        return response;
    }

    public static Map<String, Object> error(String message) {
        Map<String, Object> response = new HashMap<>();
        response.put("data", null);
        response.put("message", message);
        response.put("status", "error");
        return response;
    }
}

