<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tu código de acceso</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #f1f5f9;
      margin: 0;
      padding: 0;
    }

    .wrapper {
      max-width: 480px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
    }

    .header {
      background: linear-gradient(135deg, #2563eb, #7c3aed);
      padding: 32px 40px;
      text-align: center;
    }

    .header h1 {
      color: #ffffff;
      margin: 0;
      font-size: 22px;
      font-weight: 700;
    }

    .header p {
      color: rgba(255, 255, 255, 0.75);
      margin: 6px 0 0;
      font-size: 13px;
    }

    .body {
      padding: 36px 40px;
    }

    .body p {
      color: #475569;
      font-size: 15px;
      line-height: 1.6;
      margin: 0 0 20px;
    }

    .code-box {
      background: #f8fafc;
      border: 2px dashed #cbd5e1;
      border-radius: 12px;
      padding: 24px;
      text-align: center;
      margin: 24px 0;
    }

    .code {
      font-size: 42px;
      font-weight: 800;
      letter-spacing: 10px;
      color: #1e293b;
      font-family: 'Courier New', monospace;
    }

    .expiry {
      font-size: 13px;
      color: #94a3b8;
      margin-top: 10px;
    }

    .warning {
      background: #fef9ec;
      border-left: 3px solid #f59e0b;
      border-radius: 6px;
      padding: 12px 16px;
      font-size: 13px;
      color: #78350f;
      margin-top: 20px;
    }

    .footer {
      background: #f8fafc;
      padding: 20px 40px;
      text-align: center;
    }

    .footer p {
      font-size: 12px;
      color: #94a3b8;
      margin: 0;
    }
  </style>
</head>

<body>
  <div class="wrapper">
    <div class="header">
      <h1>⚡ Urban Stay</h1>
      <p>Plataforma de alojamientos en Lima</p>
    </div>

    <div class="body">
      <p>Hola,</p>
      <p>Recibimos una solicitud para acceder a tu cuenta. Usa el siguiente código:</p>

      <div class="code-box">
        <div class="code">{{ $code }}</div>
        <div class="expiry">⏱ Válido por {{ $expiryMinutes }} minutos</div>
      </div>

      <p>Ingresa este código en la pantalla de verificación. Es de un solo uso.</p>

      <div class="warning">
        <strong>⚠️ ¿No solicitaste este código?</strong><br />
        Ignora este mensaje. Nadie puede acceder a tu cuenta sin él.
      </div>
    </div>

    <div class="footer">
      <p>© {{ date('Y') }} Urban Stay · Lima, Perú</p>
      <p style="margin-top:4px">No respondas este correo, es automático.</p>
    </div>
  </div>
</body>

</html>