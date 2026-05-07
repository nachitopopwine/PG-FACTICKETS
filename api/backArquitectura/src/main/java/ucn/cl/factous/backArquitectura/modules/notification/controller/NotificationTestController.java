package ucn.cl.factous.backArquitectura.modules.notification.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ucn.cl.factous.backArquitectura.modules.notification.service.NotificationService;

@RestController
@RequestMapping("/test-notifications")
@CrossOrigin(origins = {"${FRONT_URI}", "${FRONT_URI_ALTERNATIVE}"})
public class NotificationTestController {

    @Autowired
    private NotificationService notificationService;

    @PostMapping("/send-test")
    public ResponseEntity<String> sendTestNotification() {
        try {
            notificationService.sendGeneralNotification(
                "test", 
                "Notificación de Prueba", 
                "Esta es una notificación de prueba para verificar WebSocket"
            );
            return ResponseEntity.ok("Notificación de prueba enviada");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    @PostMapping("/send-event-deleted")
    public ResponseEntity<String> sendEventDeletedTest() {
        try {
            notificationService.sendEventDeletedNotification(999L);
            return ResponseEntity.ok("Notificación de evento eliminado enviada");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }
}