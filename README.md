# Sin Fondo: Norte y Sur

Juego de mesa en 3D para jugar en línea con amigos, cada quien desde su teléfono.

**Jugar:** https://herreraperezeric-stack.github.io/sin-fondo/

Uno crea la sala y comparte el enlace, el código o el QR. Los demás entran sin registrarse. Juegan de 3 a 6, y las máquinas completan los lugares que falten.

## Cómo está hecho

- `index.html` tiene el juego completo: reglas, mesa en 3D y salas en línea.
- `lib/` guarda las piezas de otros: three.js, PeerJS y qrcode-generator (licencia MIT), y las letras Asap y Sansita Swashed, de Omnibus-Type (SIL Open Font License 1.1).
- No necesita servidor propio. PeerJS presenta a los teléfonos entre sí y después la partida va directo de uno a otro. Si una red no deja pasar la conexión directa, los mensajes van cifrados por un servidor público de MQTT. El teléfono de quien crea la sala lleva la partida.
