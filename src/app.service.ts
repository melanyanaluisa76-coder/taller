import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Auth Taller - Login</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f0f2f5; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
          .container { background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); width: 350px; }
          h2 { text-align: center; color: #333; }
          input { width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box; }
          button { width: 100%; padding: 10px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 16px; margin-top: 10px; }
          button:hover { background: #0056b3; }
          .toggle { text-align: center; margin-top: 15px; font-size: 14px; color: #666; cursor: pointer; }
          .toggle:hover { text-decoration: underline; }
          #register-form { display: none; }
          .error { color: red; font-size: 12px; text-align: center; margin-top: 10px; display: none; }
          .success { color: green; font-size: 12px; text-align: center; margin-top: 10px; display: none; }
        </style>
      </head>
      <body>
        <div class="container">
          <!-- LOGIN FORM -->
          <div id="login-form">
            <h2>Iniciar Sesión</h2>
            <input type="email" id="login-email" placeholder="Correo electrónico" required>
            <input type="password" id="login-password" placeholder="Contraseña" required>
            <button onclick="login()">Entrar</button>
            <p class="toggle" onclick="toggleForms()">¿No tienes cuenta? Regístrate</p>
            <p id="login-msg" class="error"></p>
          </div>

          <!-- REGISTER FORM -->
          <div id="register-form">
            <h2>Registrarse</h2>
            <input type="text" id="reg-nombre" placeholder="Nombre completo" required>
            <input type="email" id="reg-email" placeholder="Correo electrónico" required>
            <input type="password" id="reg-password" placeholder="Contraseña (min 6 chars)" required>
            <button onclick="register()">Crear Cuenta</button>
            <p class="toggle" onclick="toggleForms()">¿Ya tienes cuenta? Inicia sesión</p>
            <p id="reg-msg" class="error"></p>
          </div>
        </div>

        <script>
          const API_URL = 'http://localhost:3000/auth';

          function toggleForms() {
            const login = document.getElementById('login-form');
            const reg = document.getElementById('register-form');
            if (login.style.display === 'none') {
              login.style.display = 'block';
              reg.style.display = 'none';
            } else {
              login.style.display = 'none';
              reg.style.display = 'block';
            }
            clearMsgs();
          }

          function clearMsgs() {
            document.querySelectorAll('.error, .success').forEach(el => el.style.display = 'none');
          }

          function showMsg(id, msg, isError = true) {
            const el = document.getElementById(id);
            el.textContent = msg;
            el.style.color = isError ? 'red' : 'green';
            el.style.display = 'block';
          }

          async function login() {
            clearMsgs();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            try {
              const res = await fetch(\`\${API_URL}/login\`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
              });
              const data = await res.json();
              
              if (!res.ok) throw new Error(data.message || 'Error en login');

              localStorage.setItem('token', data.access_token);
              alert('¡Login Exitoso! Token guardado.');
              console.log('Usuario:', data.user);
            } catch (err) {
              showMsg('login-msg', err.message);
            }
          }

          async function register() {
            clearMsgs();
            const nombre = document.getElementById('reg-nombre').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;

            try {
              const res = await fetch(\`\${API_URL}/register\`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, email, password })
              });
              const data = await res.json();

              if (!res.ok) throw new Error(data.message || 'Error en registro');

              showMsg('reg-msg', '¡Registro exitoso! Ahora inicia sesión.', false);
              setTimeout(() => toggleForms(), 1500);
            } catch (err) {
              showMsg('reg-msg', err.message);
            }
          }
        </script>
      </body>
      </html>
    `;
  }
}
