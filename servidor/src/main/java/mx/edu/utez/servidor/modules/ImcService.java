package mx.edu.utez.servidor.modules;

import org.springframework.stereotype.Service;

@Service
public class ImcService {

    public double calculateImc(double weight, double height) {
        if (height <= 0) return 0;
        double imc = weight / (height * height);
        return Math.round(imc * 100.0) / 100.0;
    }
}
