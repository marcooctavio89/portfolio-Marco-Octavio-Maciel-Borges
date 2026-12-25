// Datos del portfolio. Edita aquí; los componentes solo se ocupan de la presentación.

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const cvUrl = `${base}/Marco_Maciel_CV.pdf`;

export const profile = {
  name: "Marco Octavio Maciel Borges",
  email: "marcooctavio89@gmail.com",
  github: "https://github.com/marcooctavio89",
  linkedin: "https://www.linkedin.com/in/marco-octavio-maciel-borges-24aa082b4",
  location: "Barcelona, España",
  bio: "Técnico en Sistemas Microinformáticos y Redes (SMR) y estudiante de CFGS en Administración de Sistemas Informáticos en Red (ASIX). Especializado en el despliegue y hardening de infraestructuras Linux y Windows Server, auditoría y análisis de paquetes con Wireshark, monitorización centralizada con la pila ELK y automatización de procesos mediante Bash y Python.",
  shortRole: "Técnico en SMR y estudiante de CFGS ASIX",
  roles: [
    "Administrador de Sistemas & Redes",
    "Especialista en Seguridad & Hardening",
    "Auditoría con Wireshark & Nmap",
    "Monitorización SIEM (Elasticsearch & Kibana)",
    "Automatización con Python & Bash"
  ],
  focus: [
    { area: "Administración de Sistemas", level: "Avanzado", detail: "Linux (Ubuntu, LVM, Bash) & Windows Server (AD, GPO, FSMO, Samba)" },
    { area: "Auditoría & Ciberseguridad", level: "Avanzado", detail: "Wireshark (análisis paquetes), Nmap, Metasploitable, Python audit scripts" },
    { area: "Monitorización Centralizada", level: "Sólido", detail: "Pila ELK (Elasticsearch 8, Kibana Dashboards, Agentes Winlogbeat)" }
  ]
};

export const skillCategories = [
  {
    id: "systems-networks",
    title: "Sistemas & Redes",
    badge: "INFRAESTRUCTURA",
    description: "Administración, configuración avanzada, servicios de red y gestión de identidades en entornos corporativos híbridos.",
    skills: [
      { name: "GNU/Linux (Ubuntu Server)", level: "Avanzado", tags: ["Kernel", "CLI", "Systemd"] },
      { name: "Gestión de Almacenamiento (LVM)", level: "Avanzado", tags: ["Particionado", "Volúmenes", "Snapshots"] },
      { name: "Bash Scripting & Automatización", level: "Avanzado", tags: ["Crontab", "Backups", "Pipelines"] },
      { name: "Servicios de Red & DNS (BIND9)", level: "Sólido", tags: ["DNS", "DHCP", "Enrutamiento"] },
      { name: "Windows Server (2019/2022)", level: "Avanzado", tags: ["Active Directory", "Dominio"] },
      { name: "Directivas de Grupo (GPO)", level: "Avanzado", tags: ["Hardening", "Auditoría", "Despliegue"] },
      { name: "Roles FSMO & Controladores de Dominio", level: "Sólido", tags: ["Replicación", "Esquema"] },
      { name: "Samba 4 Active Directory", level: "Sólido", tags: ["Interoperabilidad", "Linux/Windows"] }
    ]
  },
  {
    id: "cybersecurity",
    title: "Ciberseguridad & Análisis",
    badge: "DEFENSA & AUDITORÍA",
    description: "Inspección forense de tráfico, análisis de vectores de ataque, escaneo de vulnerabilidades y hardening de sistemas.",
    skills: [
      { name: "Wireshark (Inspección de Paquetes)", level: "Avanzado", tags: ["PCAP", "TCP/IP", "Filtros BPF"] },
      { name: "Nmap Network Scanner", level: "Avanzado", tags: ["Descubrimiento", "NSE Scripts", "Puertos"] },
      { name: "Metasploitable Lab", level: "Sólido", tags: ["Pentesting", "Auditoría de Servicios", "CVEs"] },
      { name: "Scripts de Auditoría en Python", level: "Avanzado", tags: ["Log Parsing", "Regex", "Automatización"] },
      { name: "Hardening de Servidores (SSH, UFW, Iptables)", level: "Avanzado", tags: ["Seguridad Perimetral", "Fail2ban"] },
      { name: "Análisis Forense de Logs (auth.log, syslog)", level: "Avanzado", tags: ["Fuerza Bruta", "Detección"] }
    ]
  },
  {
    id: "monitoring-siem",
    title: "Monitorización & SIEM",
    badge: "VISIBILIDAD",
    description: "Recolección centralizada, ingesta masiva de registros, telemetría y cuadros de mando interactivos para alerta temprana.",
    skills: [
      { name: "Elasticsearch 8", level: "Sólido", tags: ["Índices", "Consultas KQL", "Ingesta de logs"] },
      { name: "Kibana Dashboards", level: "Sólido", tags: ["Visualizaciones", "Mapas", "Alertas"] },
      { name: "Agentes Winlogbeat", level: "Sólido", tags: ["Event Logs", "Windows Security", "Sysmon"] },
      { name: "Logstash / Beats Pipeline", level: "Intermedio", tags: ["Filtros Grok", "Transformación"] },
      { name: "Centralización de Eventos en Ubuntu", level: "Avanzado", tags: ["Syslog-ng", "Rsyslog", "Alertas"] }
    ]
  },
  {
    id: "dev-databases",
    title: "Desarrollo & Bases de Datos",
    badge: "AUTOMATIZACIÓN",
    description: "Creación de herramientas a medida, scripts de soporte operativo y gestión de servicios web y bases de datos relacionales.",
    skills: [
      { name: "Python", level: "Avanzado", tags: ["Scripts Operativos", "Regex", "Manipulación de Datos"] },
      { name: "PHP", level: "Intermedio", tags: ["Backend", "Integración Web", "APIs"] },
      { name: "MySQL / MariaDB", level: "Sólido", tags: ["Consultas SQL", "Administración", "Backups"] },
      { name: "Servidor Web Apache & Nginx", level: "Sólido", tags: ["Virtual Hosts", "SSL/TLS", "Reverse Proxy"] },
      { name: "HTML5 & CSS3 / Modern Web", level: "Sólido", tags: ["Tailwind CSS", "Responsive UI"] },
      { name: "Control de Versiones Git & GitHub", level: "Avanzado", tags: ["Git CLI", "Repositorios", "CI/CD"] }
    ]
  }
];

export const languages = [
  { lang: "Español", level: "Nativo / C2" },
  { lang: "Catalán", level: "Nativo / C2" },
  { lang: "Portugués", level: "Nativo / C2" },
  { lang: "Inglés", level: "Intermedio B2" }
];

export const projects = [
  {
    title: "Script de Auditoría de Logs SSH (auth.log)",
    subtitle: "Detección de Fuerza Bruta & Análisis Forense en Linux",
    status: "AUDITORÍA",
    githubUrl: "https://github.com/marcooctavio89/python_y_ciberseguridad/tree/main/auth-log-audit",
    description: "Herramienta desarrollada en Python diseñada para parsear e interpretar registros en `/var/log/auth.log` en servidores Ubuntu y Debian. Detecta patrones anómalos de conexión SSH, intentos reiterados de fuerza bruta, usuarios inexistentes y correlación de IPs atacantes.",
    highlights: [
      "Extracción y tokenización de eventos SSH con expresiones regulares de alto rendimiento.",
      "Identificación automática de IPs recurrentes con umbral configurable de intentos fallidos.",
      "Generación de reportes limpios por terminal y exportación estructurada para equipos SOC.",
      "Integración opcional con reglas de bloqueo en cortafuegos (iptables / UFW)."
    ],
    tech: ["Python 3", "Regex", "Linux auth.log", "Bash", "Seguridad Defensiva", "Hardening"],
    terminalSnippet: "$ python3 auth_audit.py -f /var/log/auth.log --threshold 5 --json informe.json\n[ALERT] IP 203.0.113.45 excedió el límite (47 intentos fallidos)\n[CRITICAL] 2001:db8::bad superó el umbral y después inició sesión: deploy\n[INFO] Informe guardado en informe.json"
  },
  {
    title: "Análisis de Tráfico y Vulnerabilidades de Red",
    subtitle: "Laboratorio Práctico con Wireshark & Metasploitable",
    status: "LABORATORIO",
    githubUrl: "https://github.com/marcooctavio89/python_y_ciberseguridad/tree/main/wireshark-metasploitable",
    description: "Auditoría integral de seguridad en red interna emulada. Inspección profunda de paquetes con Wireshark sobre servicios legacy (FTP, Telnet y HTTP no cifrado) desplegados en entorno vulnerable Metasploitable, documentando riesgos de intercepción y mitigaciones.",
    highlights: [
      "Captura y análisis de flujos TCP/IP completos e identificación de credenciales en texto claro.",
      "Escaneo de reconocimiento y mapeo de vectores de ataque utilizando Nmap.",
      "Documentación técnica de contramedidas: migración a protocolos seguros (SFTP, SSH, HTTPS) y segmentación con VLANs.",
      "Elaboración de informe de vulnerabilidades con clasificación según impacto y severidad."
    ],
    tech: ["Wireshark", "Nmap", "Metasploitable", "TCP/IP", "FTP / HTTP", "Protocol Analysis"],
    terminalSnippet: "$ tshark -r capture.pcap -Y 'ftp.request.command == USER || ftp.request.command == PASS'\n5.120 -> USER anonymous\n5.125 -> PASS [EXPOSED_SECRET]\n[REMEDIATION] Deshabilitar FTP plano y forzar TLS/SFTP."
  },
  {
    title: "Infraestructura Active Directory & Samba AD",
    subtitle: "Despliegue de Dominio, GPO & Roles FSMO",
    status: "INFRAESTRUCTURA",
    githubUrl: "https://github.com/marcooctavio89/python_y_ciberseguridad/tree/main/active-directory-samba",
    description: "Diseño y despliegue de una infraestructura de red corporativa centralizada con Windows Server y Samba 4 AD en GNU/Linux. Gestión integral del ciclo de vida de usuarios, directivas de seguridad para endpoints y roles maestros de operaciones (FSMO).",
    highlights: [
      "Configuración de bosques y controladores de dominio redundantes.",
      "Diseño y auditoría de Directivas de Grupo (GPO): bloqueo de USBs, políticas de contraseñas complejas y restricción de software.",
      "Gestión y transferencia de roles FSMO (Schema Master, PDC Emulator, RID Master).",
      "Interoperabilidad entre clientes heterogéneos Windows 10/11 y estaciones Linux mediante autenticación Kerberos/LDAP."
    ],
    tech: ["Windows Server", "Active Directory", "GPO", "FSMO Roles", "Samba 4 AD", "DNS/DHCP", "Kerberos"],
    terminalSnippet: "PS C:\\> Get-ADDomainController -Filter * | Select-Object Name, Forest, OperationMasterRoles\nName                 : DC01\nForest               : empresa.local\nOperationMasterRoles : {SchemaMaster, DomainNamingMaster, PDCEmulator, RIDMaster, InfrastructureMaster}"
  },
  {
    title: "Entorno SIEM Centralizado (Pila ELK)",
    subtitle: "Centralización y Alertas de Seguridad en Ubuntu",
    status: "MONITORIZACIÓN",
    githubUrl: "https://github.com/marcooctavio89/python_y_ciberseguridad/tree/main/siem-elk",
    description: "Arquitectura de recolección y análisis de logs en tiempo real para visibilidad de seguridad. Despliegue de Elasticsearch 8, Kibana y agentes Winlogbeat en servidores cliente para correlacionar eventos de autenticación, privilegios e integridad.",
    highlights: [
      "Despliegue de nodo Elasticsearch 8 optimizado en Ubuntu Server con autenticación TLS.",
      "Configuración de Winlogbeat en máquinas Windows para la captura de Event IDs críticos (4624, 4625, 4672).",
      "Creación de paneles y dashboards personalizados en Kibana para visualización de intentos de inicio de sesión por origen geográfico.",
      "Definición de reglas de alerta temprana frente a escaladas de privilegios y patrones anómalos."
    ],
    tech: ["Elasticsearch 8", "Kibana", "Winlogbeat", "Ubuntu Server", "Syslog", "SIEM Architecture"],
    terminalSnippet: "$ curl --cacert /etc/elasticsearch/certs/http_ca.crt -u elastic 'https://localhost:9200/_cluster/health?pretty'\n{\n  \"cluster_name\" : \"secops-cluster\",\n  \"status\" : \"green\",\n  \"number_of_nodes\" : 1,\n  \"active_shards\" : 12\n}"
  },
  {
    title: "Automatización y Bastionado con systemd",
    subtitle: "Timers, copias SHA-256, cgroups v2, sandboxing y alertas OnFailure",
    status: "SISTEMAS",
    githubUrl: "https://github.com/marcooctavio89/python_y_ciberseguridad/tree/main/systemd-hardening",
    description: "Sustitución de tareas cron por unidades systemd en Ubuntu Server 24.04 (`srv-lnx-mmb`). Incluye copias comprimidas con verificación SHA-256 y retención de 7 días, monitorización periódica en `journald`, límites de recursos cgroups v2, bastionado de la unidad y notificación automática de fallos.",
    highlights: [
      "Temporizadores de calendario (`OnCalendar`, `Persistent=true`) y monótonos (`OnBootSec`, `OnUnitActiveSec`).",
      "Copias `tar.gz` con hash SHA-256, política de retención y omisión limpia con `ConditionPathIsDirectory`.",
      "Límites cgroups v2 (`CPUQuota=20%`, `MemoryMax=256M`, `IOWeight=10`) y bastionado (`ProtectSystem=strict`, `NoNewPrivileges=yes`, `PrivateTmp=yes`).",
      "Plantilla `avis-fallada@.service` disparada por `OnFailure=` y documentado con 6 capturas reales del servidor."
    ],
    tech: ["systemd", "Ubuntu Server", "Bash", "cgroups v2", "Hardening", "journald", "SHA-256"],
    terminalSnippet: "$ systemctl show manteniment-mmb.service -p CPUQuotaPerSecUSec -p MemoryMax -p ProtectSystem -p NoNewPrivileges\nCPUQuotaPerSecUSec=200ms\nMemoryMax=268435456\nProtectSystem=strict\nNoNewPrivileges=yes"
  }
];

export const experiences = [
  {
    type: "EXPERIENCIA LABORAL",
    role: "Técnico de Soporte Informático (Prácticas FCT)",
    organization: "Fundació Pere Tarrés",
    period: "Prácticas Formativas FCT",
    location: "Barcelona, España",
    summary: "Atención técnica integral a usuarios, resolución de incidencias en puestos de trabajo, mantenimiento preventivo de infraestructura y configuración de redes locales.",
    tasks: [
      "Soporte informático a usuarios de nivel 1 y 2 (hardware, periféricos, sistemas operativos Windows/Linux y aplicaciones).",
      "Instalación, clonación y configuración de nuevos puestos de trabajo y perfiles corporativos.",
      "Diagnóstico y resolución de incidencias en redes de área local (LAN), cableado estructurado y conectividad Wi-Fi.",
      "Gestión de accesos, inventario de equipamiento informático y documentación técnica de incidencias."
    ],
    tech: ["Soporte Nivel 1/2", "Windows 10/11", "GNU/Linux", "Redes LAN", "Hardware", "Gestión de Incidencias"]
  },
  {
    type: "EDUCACIÓN SUPERIOR",
    role: "Ciclo Formativo de Grado Superior en Administración de Sistemas Informáticos en Red (ASIX)",
    organization: "Digitech",
    period: "En curso",
    location: "Barcelona, España",
    summary: "Formación especializada en la administración, securización y optimización de redes, servidores empresariales y servicios de telecomunicaciones.",
    tasks: [
      "Administración avanzada de servidores Linux (Ubuntu Server, Debian) y Windows Server (AD DS, GPOs).",
      "Diseño y despliegue de infraestructuras de red: conmutación, enrutamiento, VLANs, subnetting, DHCP y DNS con BIND9.",
      "Seguridad perimetral y hardening: cortafuegos (iptables/UFW), inspección de tráfico con Wireshark y escaneo con Nmap.",
      "Implantación de servicios de red, servidores web y virtualización con entornos tipo VMware/Proxmox.",
      "Automatización de tareas de administración mediante scripting en Bash y scripts aplicados en Python."
    ],
    tech: ["ASIX", "Linux Server", "Windows Server AD", "VLANs", "Wireshark", "Bash Scripting", "Python", "Proxmox"]
  },
  {
    type: "FORMACIÓN PROFESIONAL",
    role: "Ciclo Formativo de Grado Medio en Sistemas Microinformáticos y Redes (SMR)",
    organization: "Salesians Sarrià",
    period: "Sep 2023 – Jun 2025",
    location: "Barcelona, España",
    summary: "Formación técnica intensiva en montaje, diagnóstico y mantenimiento de hardware, despliegue de redes de área local y administración básica de sistemas cliente.",
    tasks: [
      "Montaje, ensamblaje y verificación de equipos informáticos en banco de pruebas con diagnóstico y sustitución de hardware.",
      "Instalación, particionado y securización de sistemas operativos clientes Windows 10/11 y GNU/Linux (Ubuntu/Debian).",
      "Confección, conexión y certificación de cableado estructurado RJ-45 (T568A/B), configuración de switches y routers locales.",
      "Implementación de servidores de ficheros compartidos (Samba), copias de seguridad de datos y clonación de imágenes con Clonezilla.",
      "Despliegue y soporte técnico a aplicaciones web (CMS), suites ofimáticas y atención a incidencias de usuarios finales."
    ],
    tech: ["SMR", "Montaje Hardware", "Windows 10/11", "Ubuntu/Debian", "Cableado RJ-45", "Samba", "Clonezilla", "Redes Locales"]
  }
];
