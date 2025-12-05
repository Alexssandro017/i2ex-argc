package mx.edu.utez.servidor.modules;

import mx.edu.utez.servidor.utils.APIResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/adj-api")
@CrossOrigin(origins = "*")
public class ImcController {

    private final ImcService service = new ImcService();

    @PostMapping("/imc")
    public ResponseEntity<?> calcularImc(@RequestBody ImcRequest request) {
        try {
            double imc = service.calculateImc(request.getWeight(), request.getHeight());
            return new ResponseEntity<>(APIResponse.success(imc, "IMC calculado"), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(APIResponse.error("Error en los datos enviados"), HttpStatus.BAD_REQUEST);
        }
    }
}

