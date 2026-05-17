// prisma/seed.ts
// 100 preguntas completas de Enrutamiento Estático
// Cubre: conceptos, subnetting, comandos IOS, Packet Tracer, rutas estáticas, verificación, troubleshooting

import { PrismaClient, Nivel, TipoPregunta, Tema } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Cargando 100 preguntas...')
  await prisma.pregunta.deleteMany()

  const preguntas = [

    // ============================================================
    // BLOQUE 1 — CONCEPTOS BÁSICOS (Preguntas 1-15) — FÁCIL
    // ============================================================

    // P1
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué dispositivo conecta dos redes LAN distintas y decide por dónde enviar los paquetes?',
      pista: 'Trabaja en la capa 3 del modelo OSI y tiene múltiples interfaces de red.',
      explicacion: 'El Router conecta redes distintas y enruta paquetes entre ellas. El Switch solo conecta dispositivos dentro de la misma red LAN.',
      puntos: 10,
      opciones: JSON.stringify(['Switch', 'Hub', 'Router', 'Modem']),
      respuesta: 'Router',
    },

    // P2
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'El Gateway (Puerta de enlace) debe estar en la misma red que los equipos de la LAN. ¿Verdadero o falso?',
      pista: 'Si tu PC es 192.168.1.10/24, su gateway debe ser algo como 192.168.1.X.',
      explicacion: 'Verdadero. El Gateway es la IP del router dentro de la red local. Debe pertenecer a la misma subred que los equipos para que puedan comunicarse directamente.',
      puntos: 10,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Verdadero',
    },

    // P3
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué significa LAN?',
      pista: 'Es una red que cubre un área pequeña como una oficina o un edificio.',
      explicacion: 'LAN significa Local Area Network (Red de Área Local). Cubre áreas pequeñas como oficinas, colegios o edificios. Las WAN conectan redes separadas geográficamente.',
      puntos: 10,
      opciones: JSON.stringify(['Large Area Network', 'Local Area Network', 'Linked Access Node', 'Light Addressable Network']),
      respuesta: 'Local Area Network',
    },

    // P4
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué significa WAN?',
      pista: 'Es la red que conecta sedes de distintas ciudades como Santiago y Concepción.',
      explicacion: 'WAN significa Wide Area Network (Red de Área Amplia). Conecta redes LAN separadas geográficamente. El enlace entre dos routers de distintas ciudades es un ejemplo de WAN.',
      puntos: 10,
      opciones: JSON.stringify(['Wide Area Network', 'Wired Access Network', 'Web Area Node', 'Wireless Access Network']),
      respuesta: 'Wide Area Network',
    },

    // P5
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'Una dirección IP está compuesta por:',
      pista: 'Piensa en cuántos números separados por puntos tiene una IP como 192.168.1.10',
      explicacion: 'Una dirección IPv4 tiene 32 bits divididos en 4 octetos (grupos de 8 bits), separados por puntos. Ejemplo: 192.168.1.10 tiene 4 octetos.',
      puntos: 10,
      opciones: JSON.stringify(['2 octetos de 8 bits', '4 octetos de 8 bits', '6 octetos de 6 bits', '8 octetos de 4 bits']),
      respuesta: '4 octetos de 8 bits',
    },

    // P6
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'Dos computadores con las IPs 192.168.1.10 y 192.168.2.10 pertenecen a la misma red si ambos usan la máscara 255.255.255.0. ¿Verdadero o falso?',
      pista: 'Con /24 los primeros 3 octetos definen la red. Compara 192.168.1.X con 192.168.2.X.',
      explicacion: 'Falso. Con máscara 255.255.255.0 (/24), la red es el tercer octeto. 192.168.1.X es una red y 192.168.2.X es otra red distinta. No pueden comunicarse sin un router.',
      puntos: 10,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Falso',
    },

    // P7
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué es la dirección de broadcast en una red?',
      pista: 'Es la última dirección IP de la subred y se usa para enviar a TODOS los equipos.',
      explicacion: 'La dirección de broadcast es la última IP de la subred. Se usa para enviar un paquete a todos los equipos de la red al mismo tiempo. Por eso no se puede asignar a un host.',
      puntos: 10,
      opciones: JSON.stringify([
        'La primera IP de la subred',
        'La IP del router',
        'La última IP de la subred, usada para enviar a todos los equipos',
        'La IP del servidor DNS'
      ]),
      respuesta: 'La última IP de la subred, usada para enviar a todos los equipos',
    },

    // P8
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Para qué sirve el DNS en una red?',
      pista: 'Sin DNS tendrías que memorizar IPs como 142.250.78.46 en lugar de "google.com".',
      explicacion: 'DNS (Domain Name System) traduce nombres de dominio (como www.google.com) a direcciones IP (como 142.250.78.46). Es como una guía telefónica de internet.',
      puntos: 10,
      opciones: JSON.stringify([
        'Asigna IPs automáticamente a los equipos',
        'Traduce nombres de dominio a direcciones IP',
        'Encripta el tráfico de red',
        'Conecta dos redes distintas'
      ]),
      respuesta: 'Traduce nombres de dominio a direcciones IP',
    },

    // P9
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'El punto de color ROJO en una interfaz de Packet Tracer indica:',
      pista: 'Rojo = apagado, naranja = iniciando, verde = funcionando.',
      explicacion: 'El punto rojo indica que la interfaz está administrativamente apagada (shutdown). Debes ejecutar "no shutdown" en esa interfaz para activarla.',
      puntos: 10,
      opciones: JSON.stringify([
        'La interfaz tiene mucho tráfico',
        'La interfaz está apagada (shutdown)',
        'Hay un error de IP configurada',
        'El cable está desconectado'
      ]),
      respuesta: 'La interfaz está apagada (shutdown)',
    },

    // P10
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué cable debes usar para conectar un PC a un Switch?',
      pista: 'Se usa cuando los dispositivos son de DIFERENTE tipo (PC ↔ Switch).',
      explicacion: 'El cable Copper Straight-Through (directo) se usa entre dispositivos de diferente tipo: PC↔Switch, Switch↔Router. El cable cruzado va entre dispositivos del mismo tipo.',
      puntos: 10,
      opciones: JSON.stringify(['Cable cruzado (Crossover)', 'Cable serial DCE', 'Cable directo (Straight-Through)', 'Cable de fibra óptica']),
      respuesta: 'Cable directo (Straight-Through)',
    },

    // P11
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'El Switch puede conectar equipos de diferentes redes (ej: 192.168.1.0 y 192.168.2.0) sin necesidad de un router. ¿Verdadero o falso?',
      pista: 'El Switch trabaja en la capa 2 (MAC). ¿Puede tomar decisiones de enrutamiento IP?',
      explicacion: 'Falso. El Switch solo conecta equipos dentro de la misma red (misma LAN). Para conectar redes diferentes necesitas un Router que trabaje en la capa 3 del modelo OSI.',
      puntos: 10,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Falso',
    },

    // P12
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué tipo de cable se usa para el enlace WAN entre dos routers con puertos seriales?',
      pista: 'Es el cable especial para enlaces punto a punto entre routers. Viene en dos versiones: DCE y DTE.',
      explicacion: 'El cable Serial DCE/DTE se usa para el enlace WAN entre routers. El extremo DCE debe tener configurado el "clock rate". Se conecta a los puertos Serial del módulo HWIC-2T.',
      puntos: 10,
      opciones: JSON.stringify(['Cable directo (Straight-Through)', 'Cable cruzado (Crossover)', 'Cable Serial DCE/DTE', 'Cable de fibra monomodo']),
      respuesta: 'Cable Serial DCE/DTE',
    },

    // P13
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'En la topología PC → Switch → Router → Router → Switch → PC, ¿qué parte representa la WAN?',
      pista: 'La WAN es el enlace de largo alcance que conecta las dos sedes.',
      explicacion: 'La WAN es el enlace entre los dos routers (Router ↔ Router). Es el enlace de largo alcance que conecta las dos sedes. Todo lo demás (PC-Switch-Router) es parte de las LANs locales.',
      puntos: 10,
      opciones: JSON.stringify([
        'La conexión PC → Switch',
        'La conexión Switch → Router',
        'El enlace Router ↔ Router',
        'Toda la topología es WAN'
      ]),
      respuesta: 'El enlace Router ↔ Router',
    },

    // P14
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'El enrutamiento estático requiere que el administrador configure manualmente las rutas en cada router. ¿Verdadero o falso?',
      pista: 'Compáralo con el enrutamiento dinámico donde los routers aprenden las rutas solos.',
      explicacion: 'Verdadero. En el enrutamiento estático, el administrador debe escribir manualmente cada ruta en cada router usando el comando "ip route". Es opuesto al enrutamiento dinámico (OSPF, RIP) donde los routers aprenden las rutas automáticamente.',
      puntos: 10,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Verdadero',
    },

    // P15
    {
      tema: Tema.CONCEPTOS_BASICOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Cuál de estos es un ejemplo válido de dirección IP privada?',
      pista: 'Las IPs privadas están en los rangos 10.x.x.x, 172.16-31.x.x o 192.168.x.x.',
      explicacion: '192.168.1.100 es una IP privada del rango 192.168.0.0/16. Las IPs privadas no son enrutables en internet y se usan en redes locales. 8.8.8.8 es una IP pública (Google DNS).',
      puntos: 10,
      opciones: JSON.stringify(['8.8.8.8', '200.10.2.1', '192.168.1.100', '142.250.78.46']),
      respuesta: '192.168.1.100',
    },

    // ============================================================
    // BLOQUE 2 — SUBNETTING (Preguntas 16-30) — FÁCIL/INTERMEDIO
    // ============================================================

    // P16
    {
      tema: Tema.SUBNETTING, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'Necesitas conectar 10 equipos. ¿Qué máscara es la más eficiente?',
      pista: '/28 da 14 hosts — justo suficiente para 10 equipos sin desperdiciar muchas IPs.',
      explicacion: '/28 (255.255.255.240) da 14 hosts disponibles. Es la más eficiente para 10 equipos. /27 da 30 (demasiado), /29 da 6 (insuficiente).',
      puntos: 10,
      opciones: JSON.stringify(['/24 — 254 hosts', '/27 — 30 hosts', '/28 — 14 hosts', '/29 — 6 hosts']),
      respuesta: '/28 — 14 hosts',
    },

    // P17
    {
      tema: Tema.SUBNETTING, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'Necesitas conectar 70 equipos. ¿Qué máscara debes usar?',
      pista: '/25 da 126 hosts — suficiente para 70. /26 da solo 62 — no alcanza.',
      explicacion: '/25 (255.255.255.128) da 126 hosts disponibles. Es suficiente para 70 equipos. /26 daría solo 62 hosts, que no alcanza para 70.',
      puntos: 10,
      opciones: JSON.stringify(['/24 — 254 hosts', '/25 — 126 hosts', '/26 — 62 hosts', '/27 — 30 hosts']),
      respuesta: '/25 — 126 hosts',
    },

    // P18
    {
      tema: Tema.SUBNETTING, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Cuántos hosts disponibles tiene una red /24 (255.255.255.0)?',
      pista: 'Fórmula: 2^(bits de host) - 2. Con /24 tienes 8 bits de host.',
      explicacion: '2^8 = 256 - 2 = 254 hosts disponibles. Se restan 2: la dirección de red (primera) y la de broadcast (última), que no se pueden asignar a equipos.',
      puntos: 10,
      opciones: JSON.stringify(['256 hosts', '254 hosts', '255 hosts', '252 hosts']),
      respuesta: '254 hosts',
    },

    // P19
    {
      tema: Tema.SUBNETTING, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'La máscara /30 (255.255.255.252) se usa principalmente para:',
      pista: 'Solo da 2 hosts — perfecto para un enlace entre exactamente 2 dispositivos.',
      explicacion: '/30 da exactamente 2 hosts disponibles. Es la máscara ideal para enlaces WAN punto a punto entre 2 routers, donde solo se necesitan 2 IPs (una para cada router).',
      puntos: 10,
      opciones: JSON.stringify([
        'Redes con muchos equipos',
        'Enlace WAN entre 2 routers',
        'Redes inalámbricas grandes',
        'Servidores con múltiples IPs'
      ]),
      respuesta: 'Enlace WAN entre 2 routers',
    },

    // P20
    {
      tema: Tema.SUBNETTING, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Cuál es la máscara equivalente a /25 en notación decimal?',
      pista: '25 bits en 1 = 11111111.11111111.11111111.10000000 en binario.',
      explicacion: '/25 equivale a 255.255.255.128. Los primeros 25 bits son 1 y los últimos 7 son 0. El último octeto es 10000000 en binario = 128 en decimal.',
      puntos: 10,
      opciones: JSON.stringify(['255.255.255.0', '255.255.255.128', '255.255.255.192', '255.255.255.224']),
      respuesta: '255.255.255.128',
    },

    // P21
    {
      tema: Tema.SUBNETTING, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'La red 192.168.1.0/28 tiene como primera IP usable:',
      pista: 'La primera IP de la subred es la dirección de red (no usable). La primera usable es la siguiente.',
      explicacion: '192.168.1.0 es la dirección de red. La primera IP usable es 192.168.1.1, que se asigna al router (gateway). La última usable sería 192.168.1.14 y 192.168.1.15 es el broadcast.',
      puntos: 10,
      opciones: JSON.stringify(['192.168.1.0', '192.168.1.1', '192.168.1.2', '192.168.1.14']),
      respuesta: '192.168.1.1',
    },

    // P22
    {
      tema: Tema.SUBNETTING, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'La red LAN Chillán usa 172.20.1.0 y necesita 70 equipos. ¿Cuál es la máscara en notación decimal (ej: 255.255.255.0)?',
      pista: 'Necesitas al menos 70+2 hosts. 2^7=128 hosts → /25 = 255.255.255.128',
      explicacion: '255.255.255.128 (/25) da 126 hosts disponibles — suficiente para 70 equipos. Se calcula: necesito más de 70, la potencia de 2 siguiente es 128 (2^7), entonces quedan 7 bits para hosts → /25.',
      puntos: 20,
      opciones: null,
      respuesta: '255.255.255.128',
    },

    // P23
    {
      tema: Tema.SUBNETTING, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'La red LAN Arica usa 191.32.16.0 y necesita 70 equipos. ¿Cuál es la máscara correcta?',
      pista: 'Es la misma situación que la red Chillán — misma cantidad de equipos, misma solución.',
      explicacion: '255.255.255.128 (/25) da 126 hosts — suficiente para 70. La dirección de red cambia (191.32.16.0) pero la máscara es la misma porque el requerimiento de hosts es igual.',
      puntos: 20,
      opciones: null,
      respuesta: '255.255.255.128',
    },

    // P24
    {
      tema: Tema.SUBNETTING, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'La red 172.19.4.0 necesita soportar 200 equipos. ¿Qué máscara usarías?',
      pista: '2^8=256 hosts, pero /24 da 254 disponibles. ¿Alcanza para 200?',
      explicacion: '/24 (255.255.255.0) da 254 hosts — suficiente para 200 equipos. /25 solo da 126 (insuficiente). Es la máscara más pequeña que soporta 200 hosts.',
      puntos: 20,
      opciones: JSON.stringify(['/23 — 510 hosts', '/24 — 254 hosts', '/25 — 126 hosts', '/26 — 62 hosts']),
      respuesta: '/24 — 254 hosts',
    },

    // P25
    {
      tema: Tema.SUBNETTING, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'Para una red de 15 equipos, ¿qué máscara sería correcta?',
      pista: '/28 da 14 hosts (insuficiente para 15). El siguiente es /27 con 30 hosts.',
      explicacion: '/27 (255.255.255.224) da 30 hosts disponibles — suficiente para 15 equipos. /28 solo da 14, que no alcanza.',
      puntos: 20,
      opciones: JSON.stringify(['/26 — 62 hosts', '/27 — 30 hosts', '/28 — 14 hosts', '/29 — 6 hosts']),
      respuesta: '/27 — 30 hosts',
    },

    // P26
    {
      tema: Tema.SUBNETTING, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'En la red 192.168.1.0/28, la IP 192.168.1.15 se puede asignar a un equipo. ¿Verdadero o falso?',
      pista: '/28 tiene 16 IPs totales (0-15). La última IP de cualquier subred es el broadcast.',
      explicacion: 'Falso. 192.168.1.15 es la dirección de broadcast de esta subred /28 (rango 0-15). No se puede asignar a un equipo. La última IP usable sería 192.168.1.14.',
      puntos: 20,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Falso',
    },

    // P27
    {
      tema: Tema.SUBNETTING, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'La red 154.16.1.0 necesita 50 equipos. Selecciona la máscara más eficiente:',
      pista: '2^6=64 hosts → /26 da 62 disponibles. ¿Alcanza para 50?',
      explicacion: '/26 (255.255.255.192) da 62 hosts — suficiente para 50 equipos. /25 daría 126 (demasiado). /26 es la más eficiente.',
      puntos: 20,
      opciones: JSON.stringify(['/24 — 254 hosts', '/25 — 126 hosts', '/26 — 62 hosts', '/27 — 30 hosts']),
      respuesta: '/26 — 62 hosts',
    },

    // P28
    {
      tema: Tema.SUBNETTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'Tienes la red 172.18.2.0 con 15 equipos. Escribe la máscara correcta en notación decimal:',
      pista: '/27 = 255.255.255.224 da 30 hosts. /28 = 255.255.255.240 da 14 hosts. ¿Cuál alcanza para 15?',
      explicacion: '255.255.255.224 (/27) da 30 hosts — suficiente para 15 equipos. /28 da solo 14, que no alcanza. Siempre debes elegir la que supera el requerimiento.',
      puntos: 30,
      opciones: null,
      respuesta: '255.255.255.224',
    },

    // P29
    {
      tema: Tema.SUBNETTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'El router R1 tiene G0/0 en 192.168.1.0/28. ¿Cuál de estas IPs podría asignarse a PC1 en esa red?',
      pista: '/28 tiene rango .0 a .15. La red es .0 y el broadcast es .15.',
      explicacion: '192.168.1.5 está dentro del rango usable (.1 a .14) de la subred /28. La .0 es la red, .15 es broadcast, y .20/.100 están fuera del rango.',
      puntos: 30,
      opciones: JSON.stringify(['192.168.1.0', '192.168.1.5', '192.168.1.15', '192.168.1.20']),
      respuesta: '192.168.1.5',
    },

    // P30
    {
      tema: Tema.SUBNETTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'La LAN Santiago tiene 172.19.4.0 con 200 equipos. El router R2 usa la primera IP disponible. ¿Cuál es la IP del gateway de esa red?',
      pista: 'La primera IP disponible (después de la dirección de red) se asigna al router como gateway.',
      explicacion: '172.19.4.1 es la primera IP usable de la red 172.19.4.0/24. La .0 es la dirección de red. El router toma la primera disponible (.1) como gateway de esa LAN.',
      puntos: 30,
      opciones: null,
      respuesta: '172.19.4.1',
    },

    // ============================================================
    // BLOQUE 3 — COMANDOS IOS (Preguntas 31-55) — TODOS LOS NIVELES
    // ============================================================

    // P31
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué comando usas para entrar al modo privilegiado desde el modo usuario (Router>)?',
      pista: 'Es la primera palabra que escribes al abrir la CLI. Cambia Router> a Router#',
      explicacion: '"enable" te lleva del modo usuario (Router>) al modo privilegiado (Router#). Sin este paso no puedes ver la configuración ni entrar a configurar el router.',
      puntos: 10,
      opciones: JSON.stringify(['configure terminal', 'enable', 'start', 'admin']),
      respuesta: 'enable',
    },

    // P32
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué comando usas para entrar al modo de configuración global (Router#→Router(config)#)?',
      pista: 'Es una frase de dos palabras. Siempre va después de "enable".',
      explicacion: '"configure terminal" (o "conf t" abreviado) te lleva al modo de configuración global donde puedes cambiar la configuración del router.',
      puntos: 10,
      opciones: JSON.stringify(['enable config', 'configure terminal', 'global config', 'config start']),
      respuesta: 'configure terminal',
    },

    // P33
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué comando activa una interfaz que está apagada en el router?',
      pista: 'Es la "negación" del comando shutdown. Se escribe con la palabra "no" al inicio.',
      explicacion: '"no shutdown" activa la interfaz. Por defecto, todas las interfaces del router están apagadas y debes activarlas explícitamente con este comando desde el modo (config-if)#.',
      puntos: 10,
      opciones: JSON.stringify(['start interface', 'enable interface', 'no shutdown', 'interface up']),
      respuesta: 'no shutdown',
    },

    // P34
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué comando guarda la configuración del router para que no se pierda al apagarlo?',
      pista: 'Son 2 letras — abreviación de "write memory".',
      explicacion: '"wr" (write memory) guarda la configuración de la RAM (running-config) a la NVRAM (startup-config). Sin esto, al apagar el router se pierde toda la configuración.',
      puntos: 10,
      opciones: JSON.stringify(['save', 'wr', 'store', 'commit']),
      respuesta: 'wr',
    },

    // P35
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué comando se usa para cambiar el nombre del router a "R1"?',
      pista: 'El comando empieza con "host" y define el "nombre" del dispositivo.',
      explicacion: '"hostname R1" cambia el nombre del router. Después de ejecutarlo, el prompt cambia de "Router(config)#" a "R1(config)#". Ayuda a identificar cada router en la topología.',
      puntos: 10,
      opciones: JSON.stringify(['name R1', 'hostname R1', 'setname R1', 'router-name R1']),
      respuesta: 'hostname R1',
    },

    // P36
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'Estás en R1(config)# y quieres configurar la interfaz GigabitEthernet0/0. ¿Qué comando usas?',
      pista: 'El comando empieza con "interface" seguido del nombre completo o abreviado de la interfaz.',
      explicacion: '"interface GigabitEthernet0/0" (o "int g0/0") te lleva al modo de configuración de interfaz (config-if)# donde puedes asignar IPs y activar la interfaz.',
      puntos: 10,
      opciones: JSON.stringify([
        'go GigabitEthernet0/0',
        'interface GigabitEthernet0/0',
        'config GigabitEthernet0/0',
        'set interface GigabitEthernet0/0'
      ]),
      respuesta: 'interface GigabitEthernet0/0',
    },

    // P37
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.FACIL, tipo: TipoPregunta.COMPLETAR,
      enunciado: 'Completa el comando para asignar la IP 192.168.1.1 con máscara /24:\n\nip ________ 192.168.1.1 255.255.255.0',
      pista: 'La palabra que va en el espacio define que estás asignando una "dirección" a la interfaz.',
      explicacion: 'El comando completo es "ip address 192.168.1.1 255.255.255.0". La palabra "address" indica que estás asignando una dirección IP a la interfaz activa.',
      puntos: 10,
      opciones: null,
      respuesta: 'address',
    },

    // P38
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Desde qué modo puedes ejecutar el comando "ip address 192.168.1.1 255.255.255.0"?',
      pista: 'Primero debes entrar a la interfaz específica. El prompt termina en (config-if)#.',
      explicacion: 'El comando "ip address" solo funciona desde el modo de configuración de interfaz R1(config-if)#. Primero debes ejecutar "interface GigabitEthernet0/0" para llegar a ese modo.',
      puntos: 10,
      opciones: JSON.stringify([
        'Modo usuario: Router>',
        'Modo privilegiado: Router#',
        'Modo config global: Router(config)#',
        'Modo config interfaz: Router(config-if)#'
      ]),
      respuesta: 'Modo config interfaz: Router(config-if)#',
    },

    // P39
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'Escribe el comando completo para asignar IP 172.20.1.1 con máscara /25 a una interfaz del router:',
      pista: 'Sintaxis: ip address [IP] [máscara decimal]. /25 = 255.255.255.128',
      explicacion: '"ip address 172.20.1.1 255.255.255.128" — se ejecuta dentro de la interfaz (config-if)#. La máscara /25 en decimal es 255.255.255.128.',
      puntos: 20,
      opciones: null,
      respuesta: 'ip address 172.20.1.1 255.255.255.128',
    },

    // P40
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ORDENAR,
      enunciado: 'Ordena los comandos para configurar correctamente la interfaz G0/0 de R1 con IP 192.168.1.1/24:',
      pista: 'Primero entras al modo privilegiado, luego a configuración, luego a la interfaz, asignas IP y activas.',
      explicacion: 'El orden es: enable → configure terminal → interface G0/0 → ip address → no shutdown → exit. Siempre debes estar en el modo correcto antes de ejecutar cada comando.',
      puntos: 20,
      opciones: JSON.stringify([
        'no shutdown',
        'ip address 192.168.1.1 255.255.255.0',
        'enable',
        'exit',
        'configure terminal',
        'interface GigabitEthernet0/0'
      ]),
      respuesta: JSON.stringify([
        'enable',
        'configure terminal',
        'interface GigabitEthernet0/0',
        'ip address 192.168.1.1 255.255.255.0',
        'no shutdown',
        'exit'
      ]),
    },

    // P41
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'Estás en R1(config-if)# y quieres volver a R1(config)#. ¿Qué comando usas?',
      pista: '"exit" retrocede un nivel. "end" salta directo al modo privilegiado.',
      explicacion: '"exit" te retrocede un nivel: de (config-if)# vuelves a (config)#. Si usas "end" o Ctrl+Z vas directo a R1# (modo privilegiado).',
      puntos: 20,
      opciones: JSON.stringify(['end', 'exit', 'back', 'return']),
      respuesta: 'exit',
    },

    // P42
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'Desde R1(config-if)#, ¿qué comando te lleva directamente al modo privilegiado R1# sin pasar por (config)#?',
      pista: 'Es un comando de 3 letras o también puedes usar Ctrl+Z.',
      explicacion: '"end" te lleva directamente desde cualquier modo de configuración al modo privilegiado (R1#). Es útil cuando terminas de configurar y quieres verificar.',
      puntos: 20,
      opciones: JSON.stringify(['exit', 'quit', 'end', 'back']),
      respuesta: 'end',
    },

    // P43
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.COMPLETAR,
      enunciado: 'Para configurar la interfaz Serial0/0/0, el comando es:\n\ninterface ________0/0/0',
      pista: 'Las interfaces seriales se llaman "Serial" (con S mayúscula en Cisco IOS).',
      explicacion: 'El comando es "interface Serial0/0/0". Las interfaces seriales del módulo HWIC-2T se identifican como Serial0/0/0 y Serial0/0/1 en el router 2911.',
      puntos: 20,
      opciones: null,
      respuesta: 'Serial',
    },

    // P44
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'En un enlace serial WAN, ¿en qué extremo se debe configurar el "clock rate"?',
      pista: 'El extremo DCE es el que tiene el pequeño reloj en el cable de Packet Tracer.',
      explicacion: 'El "clock rate" solo se configura en el extremo DCE del cable serial. El DCE es el que proporciona la señal de sincronización. Si lo pones en el DTE, el enlace no levantará.',
      puntos: 20,
      opciones: JSON.stringify([
        'En ambos routers',
        'En ninguno de los routers',
        'Solo en el extremo DCE',
        'Solo en el extremo DTE'
      ]),
      respuesta: 'Solo en el extremo DCE',
    },

    // P45
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'Escribe el comando completo para configurar el clock rate en 64000 bps en una interfaz serial:',
      pista: 'El comando va dentro de la interfaz serial (config-if)# y define la velocidad del reloj.',
      explicacion: '"clock rate 64000" configura la velocidad de sincronización del enlace serial. Solo se ejecuta en el lado DCE de la conexión WAN.',
      puntos: 20,
      opciones: null,
      respuesta: 'clock rate 64000',
    },

    // P46
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'Después de configurar el router, ¿cuál es el comando largo equivalente a "wr" para guardar?',
      pista: 'Copia la configuración que está corriendo en RAM hacia la configuración de inicio en NVRAM.',
      explicacion: '"copy running-config startup-config" guarda la configuración actual (RAM) en la memoria de inicio (NVRAM). "wr" es la forma abreviada del mismo comando.',
      puntos: 20,
      opciones: JSON.stringify([
        'save running-config',
        'copy running-config startup-config',
        'write startup-config',
        'store config nvram'
      ]),
      respuesta: 'copy running-config startup-config',
    },

    // P47
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'Quieres ver la configuración actual que está corriendo en el router. ¿Qué comando usas?',
      pista: 'Muestra la configuración que está en RAM en este momento.',
      explicacion: '"show running-config" muestra la configuración activa en RAM. Es útil para verificar todo lo que has configurado: hostname, IPs, rutas, etc.',
      puntos: 20,
      opciones: JSON.stringify([
        'show startup-config',
        'show config',
        'show running-config',
        'display config'
      ]),
      respuesta: 'show running-config',
    },

    // P48
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'El comando "show ip interface brief" muestra la IP y el estado (up/down) de todas las interfaces del router. ¿Verdadero o falso?',
      pista: 'Es el comando de verificación más usado. "brief" indica que es un resumen.',
      explicacion: 'Verdadero. "show ip interface brief" muestra una tabla con todas las interfaces, su IP asignada, el estado físico (up/down) y el estado del protocolo. Es el primer comando que deberías ejecutar para verificar.',
      puntos: 20,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Verdadero',
    },

    // P49
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ORDENAR,
      enunciado: 'Ordena los comandos para configurar R1 completo: hostname R1, IP LAN 192.168.1.1/24 en G0/0, IP WAN 200.10.2.1/30 en G0/1, y guardar:',
      pista: 'Configura cada interfaz por separado. Recuerda: entrar → IP → no shutdown → salir. Al final guarda.',
      explicacion: 'El orden correcto asegura que estés en el modo correcto para cada comando. Cada interfaz necesita su propio bloque de configuración: entrar, IP, activar, salir.',
      puntos: 30,
      opciones: JSON.stringify([
        'wr', 'ip address 200.10.2.1 255.255.255.252', 'enable',
        'interface GigabitEthernet0/0', 'configure terminal', 'interface GigabitEthernet0/1',
        'ip address 192.168.1.1 255.255.255.0', 'no shutdown', 'no shutdown',
        'hostname R1', 'exit', 'exit', 'end'
      ]),
      respuesta: JSON.stringify([
        'enable', 'configure terminal', 'hostname R1',
        'interface GigabitEthernet0/0', 'ip address 192.168.1.1 255.255.255.0', 'no shutdown', 'exit',
        'interface GigabitEthernet0/1', 'ip address 200.10.2.1 255.255.255.252', 'no shutdown', 'exit',
        'end', 'wr'
      ]),
    },

    // P50
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'Escribe el comando completo para agregar la IP 200.10.2.1 con máscara /30 a la interfaz Serial0/0/0 del router (solo el comando ip address):',
      pista: '/30 = 255.255.255.252. El comando siempre tiene el mismo formato: ip address [IP] [máscara decimal].',
      explicacion: '"ip address 200.10.2.1 255.255.255.252" — La máscara /30 en decimal es 255.255.255.252. Se ejecuta dentro de la interfaz Serial0/0/0 en modo (config-if)#.',
      puntos: 30,
      opciones: null,
      respuesta: 'ip address 200.10.2.1 255.255.255.252',
    },

    // P51 — Situacional
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Abres la CLI del router y ves el prompt "Router>". Quieres asignar la IP 192.168.1.1 a G0/0. ¿Cuál es la secuencia correcta de primeros 2 comandos?',
      pista: 'Desde Router> primero necesitas permisos de admin, luego entrar al modo de configuración.',
      explicacion: 'Desde Router> primero vas con "enable" al modo privilegiado (Router#), y luego con "configure terminal" al modo de configuración global (Router(config)#). Recién ahí puedes acceder a las interfaces.',
      puntos: 30,
      opciones: JSON.stringify([
        'configure terminal → interface G0/0',
        'enable → configure terminal',
        'hostname → enable',
        'interface G0/0 → ip address'
      ]),
      respuesta: 'enable → configure terminal',
    },

    // P52 — Situacional
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Acabas de escribir "interface GigabitEthernet0/0" y el prompt muestra R1(config-if)#. Ahora quieres asignar la IP 192.168.1.1/24. ¿Qué escribes?',
      pista: 'Ya estás en el modo correcto (config-if)#. Solo necesitas el comando de asignación de IP.',
      explicacion: '"ip address 192.168.1.1 255.255.255.0" — ya estás en el modo correcto. Recuerda convertir /24 a su forma decimal: 255.255.255.0.',
      puntos: 30,
      opciones: JSON.stringify([
        'enable ip 192.168.1.1 255.255.255.0',
        'ip address 192.168.1.1 255.255.255.0',
        'set ip 192.168.1.1 /24',
        'address 192.168.1.1 mask 255.255.255.0'
      ]),
      respuesta: 'ip address 192.168.1.1 255.255.255.0',
    },

    // P53 — Situacional
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Configuraste la IP en G0/0 pero el punto sigue ROJO en Packet Tracer. ¿Qué comando falta?',
      pista: 'Las interfaces del router están apagadas por defecto aunque tengan IP asignada.',
      explicacion: 'Falta el comando "no shutdown". Aunque hayas asignado la IP, la interfaz sigue apagada hasta que ejecutes "no shutdown" en ella.',
      puntos: 20,
      opciones: JSON.stringify([
        'ip route 0.0.0.0 0.0.0.0',
        'no shutdown',
        'wr',
        'configure terminal'
      ]),
      respuesta: 'no shutdown',
    },

    // P54 — Situacional
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Terminas de configurar el router y cierras Packet Tracer. Al abrirlo de nuevo, todas las IPs desaparecieron. ¿Qué olvidaste?',
      pista: 'La configuración en RAM se pierde al apagar. ¿Cómo se guarda en memoria permanente?',
      explicacion: 'Olvidaste ejecutar "wr" (write memory). La configuración en RAM (running-config) es volátil y se pierde al apagar. "wr" la copia a la NVRAM (startup-config) que persiste.',
      puntos: 20,
      opciones: JSON.stringify([
        'Olvidé ejecutar "no shutdown"',
        'Olvidé ejecutar "wr"',
        'Olvidé ejecutar "enable"',
        'Olvidé ejecutar "end"'
      ]),
      respuesta: 'Olvidé ejecutar "wr"',
    },

    // P55 — Situacional
    {
      tema: Tema.COMANDOS_IOS, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Asignaste mal la IP a una interfaz. ¿Qué comando usas para quitar esa IP antes de asignar la correcta?',
      pista: 'Para quitar una configuración en Cisco IOS, se usa "no" antes del comando que la creó.',
      explicacion: '"no ip address" quita la IP asignada a la interfaz. Después puedes asignar la correcta con "ip address [IP] [máscara]". En Cisco IOS, "no + comando" deshace la configuración.',
      puntos: 30,
      opciones: JSON.stringify([
        'delete ip address',
        'remove ip address',
        'no ip address',
        'clear ip address'
      ]),
      respuesta: 'no ip address',
    },

    // ============================================================
    // BLOQUE 4 — ENRUTAMIENTO ESTÁTICO (Preguntas 56-75)
    // ============================================================

    // P56
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Cuál es la sintaxis correcta del comando de ruta estática?',
      pista: 'El comando tiene 4 partes: el comando, la red destino, la máscara y hacia dónde ir.',
      explicacion: '"ip route [red destino] [máscara] [next-hop]" es la sintaxis. Le dice al router: para llegar a [red destino]/[máscara], envía el tráfico hacia [next-hop].',
      puntos: 10,
      opciones: JSON.stringify([
        'route ip [destino] [máscara] [next-hop]',
        'ip route [red destino] [máscara] [next-hop]',
        'static route [destino] via [next-hop]',
        'add route [destino] [máscara] [next-hop]'
      ]),
      respuesta: 'ip route [red destino] [máscara] [next-hop]',
    },

    // P57
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.FACIL, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'En el comando "ip route 172.20.1.0 255.255.255.128 200.10.2.2", el 200.10.2.2 es la IP del router vecino al que envío el tráfico. ¿Verdadero o falso?',
      pista: 'El tercer parámetro del comando ip route es el "next-hop" — el siguiente salto.',
      explicacion: 'Verdadero. 200.10.2.2 es el next-hop (siguiente salto) — la IP del router vecino por donde se envía el tráfico para llegar a 172.20.1.0. Debe ser la IP directamente accesible desde este router.',
      puntos: 10,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Verdadero',
    },

    // P58
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Desde qué modo se ejecuta el comando "ip route"?',
      pista: 'No es dentro de una interfaz. Es en el nivel de configuración general del router.',
      explicacion: 'El comando "ip route" se ejecuta desde el modo de configuración global: R1(config)#. No va dentro de una interfaz específica, sino a nivel general del router.',
      puntos: 10,
      opciones: JSON.stringify([
        'Modo usuario: Router>',
        'Modo privilegiado: Router#',
        'Modo config global: Router(config)#',
        'Modo config interfaz: Router(config-if)#'
      ]),
      respuesta: 'Modo config global: Router(config)#',
    },

    // P59
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'R1 tiene LAN 192.168.1.0/24 y R2 tiene LAN 172.20.1.0/25. WAN: R1→200.10.2.1, R2→200.10.2.2. ¿Qué ruta pones en R1?',
      pista: 'En R1 debes apuntar hacia la RED de R2. El next-hop es la IP WAN de R2.',
      explicacion: '"ip route 172.20.1.0 255.255.255.128 200.10.2.2" — apuntas la red destino de R2 (172.20.1.0/25) hacia la IP WAN de R2 (200.10.2.2). R1 enviará el tráfico hacia R2 para que lo entregue.',
      puntos: 20,
      opciones: JSON.stringify([
        'ip route 192.168.1.0 255.255.255.0 200.10.2.1',
        'ip route 172.20.1.0 255.255.255.128 200.10.2.2',
        'ip route 200.10.2.0 255.255.255.252 172.20.1.1',
        'ip route 172.20.1.0 255.255.255.0 192.168.1.1'
      ]),
      respuesta: 'ip route 172.20.1.0 255.255.255.128 200.10.2.2',
    },

    // P60
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'Escribe la ruta estática que debes poner en R2 para llegar a la LAN de R1 (192.168.1.0/24), sabiendo que la IP WAN de R1 es 200.10.2.1:',
      pista: 'En R2 apuntas hacia la red de R1. El next-hop es la IP WAN de R1.',
      explicacion: '"ip route 192.168.1.0 255.255.255.0 200.10.2.1" — en R2 debes apuntar la red de R1 (192.168.1.0/24) hacia la IP WAN de R1 (200.10.2.1). El enrutamiento siempre debe ser bidireccional.',
      puntos: 20,
      opciones: null,
      respuesta: 'ip route 192.168.1.0 255.255.255.0 200.10.2.1',
    },

    // P61
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'Si solo configuras la ruta estática en R1 (hacia R2) pero no en R2 (hacia R1), el ping igual funcionará. ¿Verdadero o falso?',
      pista: 'El ping envía un paquete de ida Y espera una respuesta de vuelta. ¿Puede volver si no hay ruta?',
      explicacion: 'Falso. El ping necesita ida Y vuelta. Si R2 no tiene ruta hacia la red de R1, puede recibir el ping pero no puede devolver la respuesta. El enrutamiento estático debe configurarse en AMBOS routers.',
      puntos: 20,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Falso',
    },

    // P62
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'La ruta por defecto (default route) se configura con:',
      pista: 'La ruta que captura TODO el tráfico sin destino específico usa 0.0.0.0 para red y máscara.',
      explicacion: '"ip route 0.0.0.0 0.0.0.0 [next-hop]" es la ruta por defecto. Captura cualquier tráfico que no tenga una ruta más específica. Es útil en routers con un solo camino de salida.',
      puntos: 20,
      opciones: JSON.stringify([
        'ip route default 0.0.0.0 [next-hop]',
        'ip route 0.0.0.0 0.0.0.0 [next-hop]',
        'ip route any any [next-hop]',
        'ip default-route [next-hop]'
      ]),
      respuesta: 'ip route 0.0.0.0 0.0.0.0 [next-hop]',
    },

    // P63 — Situacional
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Tienes R1 (Concepción 192.168.1.0/28) y R2 (Chillán 172.20.1.0/25). WAN usa 200.10.2.0/30. ¿Cuál debe ser el next-hop en la ruta de R1?',
      pista: 'El next-hop es la IP del extremo WAN del router vecino, no la IP de su LAN.',
      explicacion: '200.10.2.2 es el next-hop en R1. Es la IP WAN de R2 — la IP directamente accesible desde R1. NUNCA se usa como next-hop la IP LAN del router destino (172.20.1.1), porque R1 no tiene acceso directo a esa red.',
      puntos: 20,
      opciones: JSON.stringify(['172.20.1.1 (IP LAN de R2)', '200.10.2.1 (IP WAN de R1)', '200.10.2.2 (IP WAN de R2)', '192.168.1.1 (IP LAN de R1)']),
      respuesta: '200.10.2.2 (IP WAN de R2)',
    },

    // P64 — Situacional
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'SITUACIÓN: Tienes 3 routers en línea: R1 — R2 — R3. R3 tiene LAN 154.16.1.0/26. Enlace R1-R2: 200.10.1.0/30 (R2 es 200.10.1.2). ¿Qué ruta pones en R1 para llegar a la LAN de R3?',
      pista: 'R1 no puede llegar directo a R3. El tráfico debe pasar primero por R2. El next-hop desde R1 es siempre R2.',
      explicacion: '"ip route 154.16.1.0 255.255.255.192 200.10.1.2" — aunque el destino es la LAN de R3, el next-hop es R2 (200.10.1.2) porque R1 solo puede ver a R2. R2 se encargará de reenviar a R3.',
      puntos: 30,
      opciones: null,
      respuesta: 'ip route 154.16.1.0 255.255.255.192 200.10.1.2',
    },

    // P65
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ESCRIBIR,
      enunciado: 'Escribe la ruta por defecto para R1 que envía todo el tráfico desconocido hacia 200.10.2.2:',
      pista: 'La ruta por defecto captura TODO con 0.0.0.0 0.0.0.0. Solo cambias el next-hop.',
      explicacion: '"ip route 0.0.0.0 0.0.0.0 200.10.2.2" — la red 0.0.0.0 con máscara 0.0.0.0 es el "comodín" que captura cualquier destino. Aparece en la tabla de rutas como "S*".',
      puntos: 30,
      opciones: null,
      respuesta: 'ip route 0.0.0.0 0.0.0.0 200.10.2.2',
    },

    // P66 — Situacional
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Tienes 4 sedes (Arica, Santiago, Los Ángeles, Guaño) con 4 routers en topología lineal: R1-R2-R3-R4. ¿Cuántas rutas estáticas necesita R1 en total para llegar a las LANs de R2, R3 y R4?',
      pista: 'R1 necesita saber cómo llegar a CADA red remota, aunque el next-hop siempre sea R2.',
      explicacion: 'R1 necesita 3 rutas estáticas — una por cada LAN remota (R2, R3 y R4). Aunque todas apuntan al mismo next-hop (R2), son rutas distintas para redes distintas. También podría usar una sola ruta por defecto.',
      puntos: 30,
      opciones: JSON.stringify(['1 ruta estática', '2 rutas estáticas', '3 rutas estáticas', '4 rutas estáticas']),
      respuesta: '3 rutas estáticas',
    },

    // P67 — Situacional
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: En lugar de 3 rutas estáticas en R1, ¿podrías usar un solo comando para enviar todo el tráfico remoto hacia R2?',
      pista: 'Hay un tipo especial de ruta que captura todo el tráfico sin destino específico.',
      explicacion: 'Sí. "ip route 0.0.0.0 0.0.0.0 [IP WAN de R2]" (ruta por defecto) enviaría todo el tráfico desconocido hacia R2. Es más simple que 3 rutas específicas, pero menos preciso.',
      puntos: 30,
      opciones: JSON.stringify([
        'No, siempre hay que poner una ruta por cada red remota',
        'Sí, usando una ruta por defecto: ip route 0.0.0.0 0.0.0.0 [next-hop]',
        'Sí, usando el comando "ip forward-all"',
        'No, las rutas por defecto no funcionan con múltiples routers'
      ]),
      respuesta: 'Sí, usando una ruta por defecto: ip route 0.0.0.0 0.0.0.0 [next-hop]',
    },

    // P68 — Situacional
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Configuraste "ip route 172.20.1.0 255.255.255.0 200.10.2.2" pero la máscara correcta de esa red es /25. ¿Qué problema puede causar?',
      pista: 'La ruta con máscara incorrecta podría no coincidir con los paquetes que llegan.',
      explicacion: 'La ruta podría no funcionar correctamente. Si la red real es /25 (172.20.1.0-172.20.1.127) pero configuraste /24 (172.20.1.0-172.20.1.255), podrías enrutar tráfico a IPs que no existen en esa red. Siempre verifica la máscara exacta.',
      puntos: 30,
      opciones: JSON.stringify([
        'No causa ningún problema',
        'El router se apaga automáticamente',
        'La ruta podría no funcionar o enrutar tráfico incorrecto',
        'Solo afecta al ping, no al tráfico real'
      ]),
      respuesta: 'La ruta podría no funcionar o enrutar tráfico incorrecto',
    },

    // P69
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.COMPLETAR,
      enunciado: 'Completa el comando de ruta estática para llegar a 172.20.1.0/25 via 200.10.2.2:\n\nip ________ 172.20.1.0 255.255.255.128 200.10.2.2',
      pista: 'La primera palabra después de "ip" es la que indica que estás creando una ruta.',
      explicacion: 'El comando completo es "ip route 172.20.1.0 255.255.255.128 200.10.2.2". La palabra "route" es esencial — sin ella el IOS no reconocería el comando.',
      puntos: 20,
      opciones: null,
      respuesta: 'route',
    },

    // P70 — Situacional
    {
      tema: Tema.ENRUTAMIENTO_ESTATICO, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: El "show ip route" de R1 muestra la línea: "S 172.20.1.0/25 [1/0] via 200.10.2.2". ¿Qué significa el [1/0]?',
      pista: 'Los dos números entre corchetes son la distancia administrativa y la métrica.',
      explicacion: '[1/0] indica distancia administrativa 1 (valor para rutas estáticas) y métrica 0. La distancia administrativa mide la confiabilidad del protocolo de enrutamiento. Las rutas estáticas tienen 1, que es muy confiable.',
      puntos: 30,
      opciones: JSON.stringify([
        'Hay 1 router en el camino y 0 errores',
        'Distancia administrativa 1 y métrica 0',
        'La ruta tiene 1 alternativa y 0 fallos',
        'El enlace tiene 1 Mbps y 0% de pérdida'
      ]),
      respuesta: 'Distancia administrativa 1 y métrica 0',
    },

    // ============================================================
    // BLOQUE 5 — VERIFICACIÓN (Preguntas 71-80)
    // ============================================================

    // P71
    {
      tema: Tema.VERIFICACION, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué comando usas para probar la conectividad entre dos equipos en Packet Tracer?',
      pista: 'Es un comando de diagnóstico básico que envía paquetes ICMP. Es una palabra corta.',
      explicacion: '"ping [IP destino]" envía 4 paquetes ICMP al destino y espera respuesta. Es el comando básico para verificar conectividad. Se ejecuta desde la línea de comandos del PC o desde la CLI del router.',
      puntos: 10,
      opciones: JSON.stringify(['tracert', 'ping', 'check', 'connect']),
      respuesta: 'ping',
    },

    // P72
    {
      tema: Tema.VERIFICACION, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué significa el mensaje "Reply from 192.168.1.10: bytes=32" en un ping?',
      pista: '"Reply" = respuesta. El destino respondió al ping.',
      explicacion: '"Reply from..." significa que el paquete llegó al destino Y volvió correctamente. Es el resultado exitoso del ping. Si hubiera fallado mostraría "Request timed out".',
      puntos: 10,
      opciones: JSON.stringify([
        'El ping falló',
        'La IP de destino es incorrecta',
        'El paquete llegó al destino y volvió correctamente',
        'El paquete llegó pero no volvió'
      ]),
      respuesta: 'El paquete llegó al destino y volvió correctamente',
    },

    // P73
    {
      tema: Tema.VERIFICACION, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué comando muestra la tabla de rutas del router?',
      pista: 'El comando empieza con "show ip" y termina con "route" (ruta).',
      explicacion: '"show ip route" muestra la tabla de enrutamiento con todas las redes conocidas: directamente conectadas (C), estáticas (S), dinámicas (R, O, etc.). Es el comando clave para verificar el enrutamiento.',
      puntos: 20,
      opciones: JSON.stringify([
        'show ip interface brief',
        'show running-config',
        'show ip route',
        'show interfaces'
      ]),
      respuesta: 'show ip route',
    },

    // P74
    {
      tema: Tema.VERIFICACION, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'En "show ip route", la letra "C" al inicio de una línea significa:',
      pista: 'La C viene de "Connected" — directamente conectado.',
      explicacion: '"C" significa Connected (directamente conectada). Son las redes que el router tiene conectadas directamente en sus propias interfaces. No necesita rutas estáticas para estas.',
      puntos: 20,
      opciones: JSON.stringify([
        'Ruta configurada manualmente (Custom)',
        'Red directamente conectada (Connected)',
        'Ruta aprendida por RIP (Routing)',
        'Ruta cancelada (Cancelled)'
      ]),
      respuesta: 'Red directamente conectada (Connected)',
    },

    // P75
    {
      tema: Tema.VERIFICACION, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'En "show ip route", la letra "S" al inicio de una línea significa:',
      pista: 'La S viene de "Static" — configurada manualmente.',
      explicacion: '"S" significa Static (ruta estática). Son las rutas que tú configuraste manualmente con el comando "ip route". Si ves "S*" es la ruta por defecto.',
      puntos: 20,
      opciones: JSON.stringify([
        'Ruta suspendida (Suspended)',
        'Ruta del protocolo STP',
        'Ruta estática configurada manualmente (Static)',
        'Ruta del servidor (Server)'
      ]),
      respuesta: 'Ruta estática configurada manualmente (Static)',
    },

    // P76
    {
      tema: Tema.VERIFICACION, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué comando muestra el estado resumido de todas las interfaces (IP, up/down) en una sola tabla?',
      pista: 'Incluye la palabra "brief" que significa resumen.',
      explicacion: '"show ip interface brief" muestra todas las interfaces en una tabla compacta con IP, estado físico y estado del protocolo. Es el más útil para verificar rápidamente.',
      puntos: 20,
      opciones: JSON.stringify([
        'show interfaces all',
        'show ip interfaces',
        'show ip interface brief',
        'show all interfaces'
      ]),
      respuesta: 'show ip interface brief',
    },

    // P77 — Situacional
    {
      tema: Tema.VERIFICACION, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: El ping desde PC0 al gateway (192.168.1.1) funciona, pero el ping a PC1 (172.20.1.10) falla. ¿Cuál es el primer lugar donde deberías verificar?',
      pista: 'El gateway responde, así que la LAN local está bien. El problema está en el camino hacia la otra red.',
      explicacion: 'Debes verificar la tabla de rutas del router (show ip route) para ver si tiene la ruta estática hacia 172.20.1.0. Si la ruta no existe o está mal configurada, el tráfico no llega a la otra sede.',
      puntos: 20,
      opciones: JSON.stringify([
        'Revisar la IP del PC0',
        'Reiniciar el switch',
        'Verificar "show ip route" en el router para ver las rutas estáticas',
        'Cambiar el cable entre PC0 y el switch'
      ]),
      respuesta: 'Verificar "show ip route" en el router para ver las rutas estáticas',
    },

    // P78 — Situacional
    {
      tema: Tema.VERIFICACION, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: "show ip route" en R1 muestra la ruta estática S correctamente, pero el ping a PC1 igual falla con "Request timed out". ¿Qué verificarías en R2?',
      pista: 'R1 puede enviar el paquete. ¿Puede R2 devolver la respuesta?',
      explicacion: 'Deberías verificar si R2 tiene la ruta de vuelta hacia la red de PC0 (192.168.1.0). El ping de ida llega (R1 tiene la ruta), pero la respuesta no puede volver si R2 no sabe cómo llegar a la red de PC0.',
      puntos: 30,
      opciones: JSON.stringify([
        'Que R2 tenga el hostname correcto',
        'Que R2 tenga la ruta estática hacia la red de PC0',
        'Que R2 tenga el clock rate configurado',
        'Que R2 tenga el módulo HWIC-2T instalado'
      ]),
      respuesta: 'Que R2 tenga la ruta estática hacia la red de PC0',
    },

    // P79
    {
      tema: Tema.VERIFICACION, nivel: Nivel.DIFICIL, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'Si el primer paquete de un ping en Packet Tracer dice "Request timed out" pero los siguientes 3 dicen "Reply", la comunicación está funcionando correctamente. ¿Verdadero o falso?',
      pista: 'El primer timeout en Packet Tracer es normal por el proceso ARP inicial.',
      explicacion: 'Verdadero. El primer timeout es normal en Packet Tracer — ocurre mientras el router aprende la dirección MAC del destino (proceso ARP). Los paquetes siguientes que responden confirman que la comunicación funciona.',
      puntos: 30,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Verdadero',
    },

    // P80 — Situacional
    {
      tema: Tema.VERIFICACION, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: "show ip interface brief" muestra la interfaz G0/1 con estado "administratively down". ¿Qué comando falta ejecutar?',
      pista: '"Administratively down" significa que fue apagada manualmente (o nunca activada).',
      explicacion: 'Falta ejecutar "no shutdown" dentro de la interfaz G0/1. "Administratively down" es el estado inicial de todas las interfaces del router — debes activarlas manualmente.',
      puntos: 30,
      opciones: JSON.stringify([
        'ip address [IP] [máscara]',
        'no shutdown',
        'clock rate 64000',
        'configure terminal'
      ]),
      respuesta: 'no shutdown',
    },

    // ============================================================
    // BLOQUE 6 — PACKET TRACER (Preguntas 81-88)
    // ============================================================

    // P81
    {
      tema: Tema.PACKET_TRACER, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Para qué sirve el módulo HWIC-2T en el router 2911 de Packet Tracer?',
      pista: 'WAN = Wide Area Network. El módulo agrega un tipo específico de puertos.',
      explicacion: 'El módulo HWIC-2T agrega puertos seriales al router 2911. Estos puertos son necesarios para crear enlaces WAN seriales entre routers. Sin él, el router solo tiene puertos GigabitEthernet.',
      puntos: 10,
      opciones: JSON.stringify([
        'Agrega puertos WiFi al router',
        'Agrega puertos seriales para enlaces WAN',
        'Aumenta la RAM del router',
        'Agrega puertos USB'
      ]),
      respuesta: 'Agrega puertos seriales para enlaces WAN',
    },

    // P82
    {
      tema: Tema.PACKET_TRACER, nivel: Nivel.FACIL, tipo: TipoPregunta.VERDADERO_FALSO,
      enunciado: 'Debes apagar el router antes de insertar el módulo HWIC-2T en Packet Tracer. ¿Verdadero o falso?',
      pista: 'En electrónica, agregar hardware con el equipo encendido se llama "hot swap". ¿El HWIC-2T lo soporta?',
      explicacion: 'Verdadero. El router debe estar apagado antes de insertar el módulo. En Packet Tracer, ve a la pestaña Physical del router, apaga con el interruptor, inserta el módulo y vuelve a encender.',
      puntos: 10,
      opciones: JSON.stringify(['Verdadero', 'Falso']),
      respuesta: 'Verdadero',
    },

    // P83
    {
      tema: Tema.PACKET_TRACER, nivel: Nivel.FACIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Cuál es el orden correcto para agregar el módulo HWIC-2T al router en Packet Tracer?',
      pista: 'Piensa en cuándo puedes físicamente agregar hardware a un equipo real.',
      explicacion: 'El orden es: 1) Abrir router, 2) Ir a pestaña Physical, 3) Apagar el router (clic en interruptor), 4) Arrastrar HWIC-2T al slot, 5) Encender el router. Si lo haces con el router encendido, no funcionará.',
      puntos: 10,
      opciones: JSON.stringify([
        'Encender → Insertar módulo → Reiniciar',
        'Apagar → Insertar módulo → Encender',
        'Insertar módulo → Apagar → Encender',
        'Apagar → Encender → Insertar módulo'
      ]),
      respuesta: 'Apagar → Insertar módulo → Encender',
    },

    // P84
    {
      tema: Tema.PACKET_TRACER, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Desde qué pestaña del router en Packet Tracer puedes insertar el módulo HWIC-2T?',
      pista: 'No es la pestaña CLI ni Config. Es la pestaña que muestra la representación visual del hardware.',
      explicacion: 'Desde la pestaña "Physical" puedes ver el chasis del router y arrastrar módulos a los slots disponibles. Primero debes apagar el router con el interruptor en esa misma pestaña.',
      puntos: 20,
      opciones: JSON.stringify(['Config', 'CLI', 'Physical', 'Attributes']),
      respuesta: 'Physical',
    },

    // P85
    {
      tema: Tema.PACKET_TRACER, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Qué modo debes seleccionar en Packet Tracer para ver los paquetes moverse por la red paso a paso?',
      pista: 'Es el modo opuesto al modo "Realtime". Su nombre describe que puedes controlar el tiempo.',
      explicacion: 'El modo "Simulation" permite ver los paquetes moverse por la red en cámara lenta, paso a paso. Es muy útil para entender cómo viajan los datos y para hacer troubleshooting.',
      puntos: 20,
      opciones: JSON.stringify(['Realtime', 'Simulation', 'Debug', 'Monitor']),
      respuesta: 'Simulation',
    },

    // P86
    {
      tema: Tema.PACKET_TRACER, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: '¿Cómo se configura la IP de un PC en Packet Tracer?',
      pista: 'Doble clic en el PC → busca la sección de configuración de red.',
      explicacion: 'Doble clic en el PC → pestaña Desktop → IP Configuration → seleccionar Static → ingresar IP, Máscara, Gateway y DNS. No uses DHCP a menos que tengas un servidor DHCP configurado.',
      puntos: 20,
      opciones: JSON.stringify([
        'Clic derecho → Properties → Network',
        'Doble clic → CLI → ip address',
        'Doble clic → Desktop → IP Configuration',
        'Doble clic → Config → Interface'
      ]),
      respuesta: 'Doble clic → Desktop → IP Configuration',
    },

    // P87 — Situacional
    {
      tema: Tema.PACKET_TRACER, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Conectas R1 con R2 usando cable serial pero el enlace permanece ROJO aunque configuraste las IPs. El módulo HWIC-2T está instalado. ¿Qué puede faltar?',
      pista: 'En los enlaces seriales, uno de los extremos debe proveer la señal de sincronización.',
      explicacion: 'Falta el comando "clock rate 64000" en el extremo DCE del cable. Sin el clock rate, el enlace serial no puede sincronizarse y permanece caído aunque las IPs estén bien configuradas.',
      puntos: 20,
      opciones: JSON.stringify([
        'Falta reinstalar el módulo HWIC-2T',
        'Falta el comando clock rate en el lado DCE',
        'El cable serial está al revés',
        'Falta reiniciar Packet Tracer'
      ]),
      respuesta: 'Falta el comando clock rate en el lado DCE',
    },

    // P88 — Situacional
    {
      tema: Tema.PACKET_TRACER, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Guardas el archivo .pkt y lo envías a un compañero. Al abrirlo, él ve que todos los routers están APAGADOS. ¿Qué olvidaste?',
      pista: 'Packet Tracer guarda el estado del archivo incluyendo si los equipos están encendidos o apagados.',
      explicacion: 'Olvidaste encender los routers antes de guardar. Packet Tracer guarda el estado de encendido/apagado. Siempre verifica que todos los dispositivos estén encendidos y con los enlaces en verde antes de guardar y compartir.',
      puntos: 30,
      opciones: JSON.stringify([
        'Olvidé ejecutar "wr" en los routers',
        'Olvidé encender los routers antes de guardar',
        'Olvidé instalar los módulos HWIC-2T',
        'El archivo .pkt no guarda las configuraciones'
      ]),
      respuesta: 'Olvidé encender los routers antes de guardar',
    },

    // ============================================================
    // BLOQUE 7 — TROUBLESHOOTING (Preguntas 89-100)
    // ============================================================

    // P89
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: PC0 no puede hacer ping a su propio gateway (192.168.1.1). Los cables están bien. ¿Cuál es la causa más probable?',
      pista: 'Si no puede llegar al gateway, el problema está en la LAN local — no en el router ni en rutas estáticas.',
      explicacion: 'La causa más probable es que la IP del PC0 está mal configurada (distinta subred, máscara incorrecta) o que la interfaz del router está apagada. Verifica primero la configuración del PC y luego el estado de la interfaz del router.',
      puntos: 20,
      opciones: JSON.stringify([
        'Falta la ruta estática en el router',
        'IP del PC mal configurada o interfaz del router apagada',
        'El servidor DNS está caído',
        'Falta el módulo HWIC-2T'
      ]),
      respuesta: 'IP del PC mal configurada o interfaz del router apagada',
    },

    // P90
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.INTERMEDIO, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: PC0 hace ping al gateway OK, pero no llega a PC1 en otra red. "show ip route" en R1 NO muestra ninguna línea "S". ¿Qué falta?',
      pista: 'La línea "S" en show ip route indica una ruta estática. Si no aparece...',
      explicacion: 'Falta configurar la ruta estática en R1. "show ip route" sin líneas "S" significa que no hay rutas estáticas configuradas. R1 no sabe cómo llegar a la red remota.',
      puntos: 20,
      opciones: JSON.stringify([
        'Falta activar la interfaz con no shutdown',
        'Falta configurar la ruta estática con ip route',
        'Falta instalar el módulo HWIC-2T',
        'Falta reiniciar el switch'
      ]),
      respuesta: 'Falta configurar la ruta estática con ip route',
    },

    // P91
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: R1 tiene "S 172.20.1.0/25 via 200.10.2.2" en su tabla. R2 tiene "S 192.168.1.0/24 via 200.10.2.1". Aun así el ping falla. ¿Qué revisas ahora?',
      pista: 'Las rutas están bien en ambos routers. El problema podría estar en los extremos.',
      explicacion: 'Revisa las IPs de los PCs, especialmente el Default Gateway. Si el gateway del PC no coincide exactamente con la IP del router en esa interfaz, los paquetes no saldrán de la LAN. También verifica que las interfaces del router estén en "up/up".',
      puntos: 30,
      opciones: JSON.stringify([
        'Reconfigurar las rutas estáticas',
        'Verificar IPs de los PCs, especialmente el Default Gateway y estado de interfaces',
        'Reinstalar el módulo HWIC-2T',
        'Cambiar los cables straight-through por cruzados'
      ]),
      respuesta: 'Verificar IPs de los PCs, especialmente el Default Gateway y estado de interfaces',
    },

    // P92
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: El enlace serial entre R1 y R2 está en "down/down" aunque el cable está conectado y el módulo instalado. ¿Cuál es la causa más común?',
      pista: 'Un lado del enlace serial debe proveer sincronización. ¿Está configurado?',
      explicacion: 'La causa más común es que falta el comando "clock rate" en el extremo DCE. Sin clock rate, el enlace serial no puede establecer la sincronización y permanece "down/down".',
      puntos: 30,
      opciones: JSON.stringify([
        'El router no tiene suficiente RAM',
        'Falta el comando clock rate en el lado DCE',
        'Las IPs WAN están en redes distintas',
        'El módulo HWIC-2T es incompatible con el router 2911'
      ]),
      respuesta: 'Falta el comando clock rate en el lado DCE',
    },

    // P93 — Situacional
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Configuraste R1 con IP WAN 200.10.2.1/30 y R2 con IP WAN 200.10.2.5/30. El ping entre routers falla. ¿Por qué?',
      pista: '/30 tiene solo 4 IPs: .0 (red), .1, .2, .3 (broadcast). ¿Están .1 y .5 en la misma subred?',
      explicacion: '.1 y .5 no están en la misma subred /30. La red 200.10.2.0/30 contiene .1 y .2 (usables). .5 pertenece a otra subred (200.10.2.4/30). Para que se comuniquen, deben usar IPs de la misma /30: por ejemplo .1 y .2.',
      puntos: 30,
      opciones: JSON.stringify([
        'Falta el clock rate en uno de los routers',
        'Las IPs WAN están en subredes /30 distintas (deben estar en la misma)',
        'La máscara /30 es incorrecta para WAN',
        'Falta configurar el hostname en R2'
      ]),
      respuesta: 'Las IPs WAN están en subredes /30 distintas (deben estar en la misma)',
    },

    // P94 — Situacional
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: PC0 tiene IP 192.168.1.10, máscara 255.255.255.240, gateway 192.168.1.1. PC1 tiene IP 192.168.1.20, misma máscara, mismo gateway. ¿PC0 puede hacer ping a PC1?',
      pista: 'Con /28 el rango usable es .1 a .14. ¿Está .20 dentro de ese rango?',
      explicacion: 'No puede. Con máscara /28 el rango de la subred es .0 a .15 (usables .1 a .14). La IP .20 está fuera de ese rango — pertenece a otra subred. PC1 necesita una IP entre .1 y .14.',
      puntos: 30,
      opciones: JSON.stringify([
        'Sí, porque están en el mismo switch',
        'No, porque .20 está fuera del rango /28 de esa subred',
        'Sí, porque tienen el mismo gateway',
        'No, porque la máscara /28 no permite ping'
      ]),
      respuesta: 'No, porque .20 está fuera del rango /28 de esa subred',
    },

    // P95 — Situacional
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: PC0 tiene gateway 192.168.1.1 pero la interfaz G0/0 del router tiene IP 192.168.1.2. El ping al gateway falla. ¿Por qué?',
      pista: 'El gateway del PC debe apuntar exactamente a la IP del router, no a cualquier IP de la red.',
      explicacion: 'El gateway del PC (192.168.1.1) no coincide con la IP real del router (192.168.1.2). PC0 intentará enviar tráfico a .1 que no existe. El gateway debe ser exactamente la IP configurada en la interfaz del router.',
      puntos: 30,
      opciones: JSON.stringify([
        'Porque el router no tiene rutas estáticas',
        'Porque el gateway del PC (.1) no coincide con la IP del router (.2)',
        'Porque la máscara es incorrecta',
        'Porque el switch no está configurado'
      ]),
      respuesta: 'Porque el gateway del PC (.1) no coincide con la IP del router (.2)',
    },

    // P96 — Situacional
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Tienes la ruta "ip route 172.20.1.0 255.255.255.128 200.10.2.2" en R1. Pero accidentalmente también pusiste "ip route 172.20.1.0 255.255.255.0 200.10.2.2". ¿Cuál usará el router cuando llegue un paquete para 172.20.1.50?',
      pista: 'Cisco IOS usa la ruta más específica (longest prefix match) cuando hay dos rutas para el mismo destino.',
      explicacion: 'Usará la ruta /25 (255.255.255.128) porque es más específica. Cisco IOS siempre prefiere la ruta con el prefijo más largo (más específico). /25 incluye .0 a .127, mientras /24 incluye .0 a .255.',
      puntos: 30,
      opciones: JSON.stringify([
        'La primera que fue configurada (/24)',
        'La ruta /25 porque es más específica (longest prefix match)',
        'Ninguna, hay un conflicto y ambas se anulan',
        'La que tiene menor métrica'
      ]),
      respuesta: 'La ruta /25 porque es más específica (longest prefix match)',
    },

    // P97 — Situacional
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Quieres eliminar una ruta estática mal configurada. ¿Cómo la eliminas?',
      pista: 'En Cisco IOS, "no + comando" deshace lo que el comando hizo.',
      explicacion: '"no ip route 172.20.1.0 255.255.255.128 200.10.2.2" elimina la ruta estática. En IOS, pones "no" antes del comando para deshacerlo. La ruta desaparecerá de la tabla de enrutamiento.',
      puntos: 30,
      opciones: JSON.stringify([
        'delete ip route 172.20.1.0 255.255.255.128',
        'no ip route 172.20.1.0 255.255.255.128 200.10.2.2',
        'remove route 172.20.1.0',
        'clear ip route 172.20.1.0'
      ]),
      respuesta: 'no ip route 172.20.1.0 255.255.255.128 200.10.2.2',
    },

    // P98 — Situacional
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Después de configurar todo, el ping entre sedes funciona. Pero al día siguiente (al abrir Packet Tracer de nuevo), el ping falla y las rutas desaparecieron. ¿Por qué?',
      pista: '¿Qué diferencia hay entre running-config y startup-config?',
      explicacion: 'Faltó ejecutar "wr" antes de cerrar. La configuración en running-config (RAM) es volátil — se pierde al apagar. "wr" la copia a startup-config (NVRAM) que persiste. Siempre termina con "wr".',
      puntos: 30,
      opciones: JSON.stringify([
        'Packet Tracer tiene un bug que borra las rutas',
        'Faltó ejecutar "wr" para guardar en la NVRAM',
        'Las rutas estáticas expiran después de 24 horas',
        'El archivo .pkt no guarda las rutas estáticas'
      ]),
      respuesta: 'Faltó ejecutar "wr" para guardar en la NVRAM',
    },

    // P99 — Situacional complejo
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ALTERNATIVA,
      enunciado: 'SITUACIÓN: Topología de 3 routers: R1-R2-R3. PC0 en R1 no puede llegar a PC2 en R3. PC0 SÍ llega a PC1 en R2. ¿Cuál es el diagnóstico más probable?',
      pista: 'Si llega a R2 pero no a R3, el problema está entre R2 y R3, o en la configuración de R3.',
      explicacion: 'El problema más probable es que R2 no tiene ruta hacia la LAN de R3, o que R3 no tiene ruta de vuelta hacia R1. Como R1 puede llegar a R2, el enlace R1-R2 y sus rutas están bien. El problema está en el tramo R2-R3.',
      puntos: 30,
      opciones: JSON.stringify([
        'Falta ruta estática en R1 hacia R2',
        'R2 no tiene ruta hacia LAN de R3, o R3 no tiene ruta de vuelta hacia R1',
        'PC0 tiene el gateway incorrecto',
        'El switch de R3 no está configurado'
      ]),
      respuesta: 'R2 no tiene ruta hacia LAN de R3, o R3 no tiene ruta de vuelta hacia R1',
    },

    // P100 — Situacional final integrador
    {
      tema: Tema.TROUBLESHOOTING, nivel: Nivel.DIFICIL, tipo: TipoPregunta.ORDENAR,
      enunciado: 'Ordena el proceso de troubleshooting cuando el ping entre PC0 y PC1 (distinta sede) falla:',
      pista: 'Sigue el camino del paquete desde el origen. Verifica capa por capa: LAN local → router local → WAN → router remoto → LAN remota.',
      explicacion: 'El orden correcto de troubleshooting es: 1) Ping al gateway local (verifica LAN), 2) show ip interface brief (verifica interfaces del router), 3) show ip route (verifica rutas), 4) Ping entre routers (verifica WAN), 5) Verificar config PC destino.',
      puntos: 30,
      opciones: JSON.stringify([
        'Verificar IPs y gateway del PC destino',
        'show ip route en ambos routers',
        'Ping desde PC0 a su gateway',
        'Ping entre routers (WAN)',
        'show ip interface brief en el router'
      ]),
      respuesta: JSON.stringify([
        'Ping desde PC0 a su gateway',
        'show ip interface brief en el router',
        'show ip route en ambos routers',
        'Ping entre routers (WAN)',
        'Verificar IPs y gateway del PC destino'
      ]),
    },

  ]

  for (const pregunta of preguntas) {
    await prisma.pregunta.create({ data: pregunta as any })
  }

  const facil = preguntas.filter(p => p.nivel === Nivel.FACIL).length
  const medio = preguntas.filter(p => p.nivel === Nivel.INTERMEDIO).length
  const dificil = preguntas.filter(p => p.nivel === Nivel.DIFICIL).length

  console.log(`\n✅ ${preguntas.length} preguntas cargadas exitosamente!\n`)
  console.log(`📗 Fácil:       ${facil} preguntas`)
  console.log(`📘 Intermedio:  ${medio} preguntas`)
  console.log(`📕 Difícil:     ${dificil} preguntas`)
  console.log(`\n📊 Por tipo:`)
  console.log(`   Alternativa:    ${preguntas.filter(p => p.tipo === TipoPregunta.ALTERNATIVA).length}`)
  console.log(`   Verdadero/Falso:${preguntas.filter(p => p.tipo === TipoPregunta.VERDADERO_FALSO).length}`)
  console.log(`   Escribir:       ${preguntas.filter(p => p.tipo === TipoPregunta.ESCRIBIR).length}`)
  console.log(`   Ordenar:        ${preguntas.filter(p => p.tipo === TipoPregunta.ORDENAR).length}`)
  console.log(`   Completar:      ${preguntas.filter(p => p.tipo === TipoPregunta.COMPLETAR).length}`)
  console.log(`\n📚 Por tema:`)
  console.log(`   Conceptos básicos:     ${preguntas.filter(p => p.tema === Tema.CONCEPTOS_BASICOS).length}`)
  console.log(`   Subnetting:            ${preguntas.filter(p => p.tema === Tema.SUBNETTING).length}`)
  console.log(`   Packet Tracer:         ${preguntas.filter(p => p.tema === Tema.PACKET_TRACER).length}`)
  console.log(`   Comandos IOS:          ${preguntas.filter(p => p.tema === Tema.COMANDOS_IOS).length}`)
  console.log(`   Enrutamiento estático: ${preguntas.filter(p => p.tema === Tema.ENRUTAMIENTO_ESTATICO).length}`)
  console.log(`   Verificación:          ${preguntas.filter(p => p.tema === Tema.VERIFICACION).length}`)
  console.log(`   Troubleshooting:       ${preguntas.filter(p => p.tema === Tema.TROUBLESHOOTING).length}`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
