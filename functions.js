      function precargarTodasLasImagenes() {
        const imagenes = [];

        // Recorremos todos los álbumes
        Object.values(miBiblioteca).forEach((album) => {
          album.fotos.forEach((src) => {
            imagenes.push(src);
          });
        });

        const promesas = imagenes.map((src) => {
          return new Promise((resolve) => {
            const img = new Image();
            img.src = src;
            img.onload = resolve;
            img.onerror = resolve; 
          });
        });

        return Promise.all(promesas);
      }

      window.onload = async () => {
        document.getElementById("vista-estanteria").style.display = "none";

        await precargarTodasLasImagenes();

        console.log("Imágenes precargadas ✅");
      };

      function iniciarSistema() {
        document.getElementById("acceso-inicial").style.display = "none";
        document.getElementById("contenedor-preguntas").style.display = "block";
        cargarPregunta();
      }
const misPreguntas = [

    {
      q: "Para ver el contenido, confirma que eres un humano",
      ops: ["Soy un bot", "Confirmar acceso", "Cancelar"],
      a: 1,
    },
  ];

      let pIndex = 0;
      function cargarPregunta() {
        const p = misPreguntas[pIndex];
        const txtPregunta = document.getElementById("txt-pregunta");
        const cont = document.getElementById("opciones-contenedor");

        cont.innerHTML = "";
        txtPregunta.style.color = "var(--oro)";
        txtPregunta.innerText = p.q;

        p.ops.forEach((op, i) => {
          const btn = document.createElement("button");
          btn.className = "opcion-btn";
          btn.innerText = op;

          btn.onclick = () => {
            if (i === p.a) {
              if (pIndex < 0) {
                pIndex++;
                cargarPregunta();
              } else {
                Swal.fire({
                  title: "¡ACCESO ESPECIAL CONCEDIDO!",
                  text: "Has demostrado que eres un humano... ¿Quieres entrar por fin?",
                  imageUrl:
                    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJueGZueGZueGZueGZueGZueGZueGZueGZueGZueGZueGZueGZuJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3oz8xAFtqoNEAfRX7G/giphy.gif",
                  imageWidth: 300,
                  showCancelButton: true,
                  allowOutsideClick: false,
                  confirmButtonText: "¡SIIIIII, claro que sí!",
                  cancelButtonText: "¡SÍ por 1000!",
                  confirmButtonColor: "#d7af2b",
                  cancelButtonColor: "#d7af2b",
                }).then(() => {
                  entrar();
                });
              }
            } else {
              txtPregunta.style.color = "red";
              txtPregunta.innerText = "¡Error! Inténtalo de nuevo...";
              cont.style.pointerEvents = "none";

              setTimeout(() => {
                txtPregunta.style.color = "var(--oro)";
                txtPregunta.innerText = p.q;
                cont.style.pointerEvents = "auto";
              }, 1000);
            }
          };
          cont.appendChild(btn);
        });
      }
      function entrar() {
        document.getElementById("pantalla-bloqueo").style.display = "none";
        const estanteria = document.getElementById("vista-estanteria");
        estanteria.style.display = "flex";
        estanteria.style.opacity = "1";
      }
      let intervaloCronometro = null;

      function verCronometro() {
        document.getElementById("overlay-cronometro").style.display = "flex";

        const meta = new Date("2026-04-17T00:00:00").getTime();

        if (intervaloCronometro !== null) {
          clearInterval(intervaloCronometro);
        }

        function actualizar() {
          const ahora = new Date().getTime();
          const diff = meta - ahora;

          if (diff <= 0) {
            document.getElementById("timer").innerText = "00d 00h 00m 00s";
            clearInterval(intervaloCronometro);
            return;
          }

          const d = Math.floor(diff / (1000 * 60 * 60 * 24));
          const h = Math.floor(
            (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          );
          const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const s = Math.floor((diff % (1000 * 60)) / 1000);

          document.getElementById("timer").innerText =
            `${d}d ${h}h ${m}m ${s}s`;
        }

        actualizar();
        intervaloCronometro = setInterval(actualizar, 1000);
      }

      const coloresWashi = [
        "#ffadad88",
        "#ffd6a588",
        "#fdffb688",
        "#caffbf88",
        "#9bf6ff88",
        "#a0c4ff88",
        "#bdb2ff88",
        "#ffc6ff88",
      ];
      function crearWashi(clase) {
        const color =
          coloresWashi[Math.floor(Math.random() * coloresWashi.length)];
        return `<div class="washi ${clase}" style="background-color:${color}"></div>`;
      }
 const miBiblioteca = {
  paisajes: {
    color: "#2c3e50",
    titulo: "Naturaleza y Paisajes",
cancion: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    fotos: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80"
    ],
    carta: "Una exploración visual de los entornos más impresionantes del mundo natural. Fotografía de alta exposición y composición orgánica."
  },
  verano: {
    color: "#e67e22",
    titulo: "Summer Vibes",
cancion: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    fotos: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520942702018-0862200e6873?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80"
    ],
    carta: "Capturando la esencia del sol, el mar y la libertad. Un estudio sobre la luz cálida y los colores vibrantes del periodo estival."
  },
  arquitectura: {
    color: "#7f8c8d",
    titulo: "Arquitectura Minimalista",
cancion: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",    fotos: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1490197415175-074fd86b1fcc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1490138139357-fc819d02e344?auto=format&fit=crop&w=800&q=80"
    ],
    carta: "Líneas puras, estructuras modernas y el juego de sombras en el entorno urbano contemporáneo."
  },
  personas: {
    color: "#8e44ad",
    titulo: "Retratos y Vida",
  cancion: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    fotos: [
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
    ],
    carta: "La conexión humana a través del lente. Momentos cotidianos que cuentan historias universales."
  }
};

      function precargarImagenes(lista) {
        const promesas = [];

        lista.forEach((src) => {
          const img = new Image();
          img.src = src;

          promesas.push(
            new Promise((resolve) => {
              img.onload = resolve;
              img.onerror = resolve;
            }),
          );
        });

        return Promise.all(promesas);
      }

      let pasoActual = 0;
      let totalHojas = 0;

      async function abrirAlbum(id) {
        if (!miBiblioteca[id]) {
          console.error("Álbum no encontrado:", id);
          return;
        }
        const datos = miBiblioteca[id];
        document.body.style.cursor = "wait";
        await precargarImagenes(datos.fotos);
        document.body.style.cursor = "default";
        const reproductor = document.getElementById("reproductor-musica");
        reproductor.src = datos.cancion;
        reproductor.volume = 0.2;
        reproductor.play().catch((e) => console.log("Clic para sonar"));

        const contenedor = document.getElementById("libro-actual");
        contenedor.innerHTML = "";
        pasoActual = 0;

        const hojasConfig = [];
        hojasConfig.push({ fIz: "portada", fDe: datos.fotos[0] });

        for (let i = 1; i < datos.fotos.length; i += 2) {
          hojasConfig.push({
            fIz: datos.fotos[i],
            fDe: datos.fotos[i + 1] || "carta-final",
          });
        }
        if (hojasConfig[hojasConfig.length - 1].fDe !== "carta-final") {
          hojasConfig.push({ fIz: "vacio", fDe: "carta-final" });
        }

        hojasConfig.forEach((hoja, i) => {
          const divHoja = document.createElement("div");
          divHoja.className = "hoja";
          divHoja.style.zIndex = hojasConfig.length - i;

          divHoja.innerHTML = `
            <div class="cara-delante ${hoja.fIz === "portada" ? "estilo-cuero" : ""}" style="${hoja.fIz === "portada" ? "background-color:" + datos.color : ""}">
                ${
                  hoja.fIz === "portada"
                    ? `<div class="corazon-portada" style="top:15%; left:15%;">❤</div><h1 style="font-family:'Dancing Script'; font-size:2.8rem; padding: 20px;">${datos.titulo}</h1><p>Toca para empezar</p>`
                    : hoja.fIz === "vacio"
                      ? ""
                      : `<div class="marco-foto">${crearWashi("w-top")}<img src="${hoja.fIz}">${crearWashi("w-bottom")}</div>`
                }
            </div>
            <div class="cara-detras ${hoja.fDe === "carta-final" ? "estilo-cuero" : ""}" style="${hoja.fDe === "carta-final" ? "background-color:" + datos.color : ""}">
                ${
                  hoja.fDe === "carta-final"
                    ? `<h2 style="font-family:'Dancing Script'; font-size:2.5rem">❤</h2><p style="padding:20px; font-size:1.1rem;">${datos.carta}</p>`
                    : `<div class="marco-foto">${crearWashi("w-top")}<img src="${hoja.fDe}">${crearWashi("w-bottom")}</div>`
                }
            </div>`;

          divHoja.onclick = (e) => {
            e.stopPropagation();
            if (i === pasoActual) irSiguiente();
            else if (i === pasoActual - 1) irAtras();
          };
          contenedor.appendChild(divHoja);
        });

        totalHojas = hojasConfig.length;
        document.getElementById("vista-estanteria").style.opacity = "0";
        document.getElementById("vista-album").style.display = "flex";
        document.getElementById("btn-volver").style.display = "block";
      }

      function irSiguiente() {
        const hojas = document.querySelectorAll(".hoja");
        if (pasoActual < totalHojas) {
          hojas[pasoActual].classList.add("girada");
          hojas[pasoActual].style.zIndex = pasoActual + 1;
          pasoActual++;
          if (pasoActual === totalHojas) dispararLluvia();
        }
      }

      function irAtras() {
        const hojas = document.querySelectorAll(".hoja");
        if (pasoActual > 0) {
          pasoActual--;
          hojas[pasoActual].classList.remove("girada");
          hojas[pasoActual].style.zIndex = totalHojas - pasoActual;
        }
      }

      function dispararLluvia() {
        for (let i = 0; i < 40; i++) {
          const b = document.createElement("div");
          b.className = "brillo";
          b.innerText = ["✨", "🤍"][Math.floor(Math.random() * 2)];
          b.style.left = Math.random() * 100 + "vw";
          b.style.animationDelay = Math.random() * 2 + "s";
          document.body.appendChild(b);
          setTimeout(() => b.remove(), 9000);
        }
      }

      function cerrarAlbum() {
        const reproductor = document.getElementById("reproductor-musica");
        reproductor.pause();
        reproductor.currentTime = 0;
        document.getElementById("vista-estanteria").style.opacity = "1";
        document.getElementById("vista-album").style.display = "none";
        document.getElementById("btn-volver").style.display = "none";
      }