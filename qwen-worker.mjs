import { pipeline, TextStreamer } from "@huggingface/transformers";

let generator = null;

self.addEventListener("message", async function (event) {
  const texte = event.data.text;

  try {
    if (generator === null) {
      self.postMessage({
        type: "status",
        message: "Chargement de Qwen sur WebGPU...",
      });

      generator = await pipeline(
        "text-generation",
        "onnx-community/Qwen2.5-Coder-0.5B-Instruct",
        {
          device: "webgpu",
          dtype: "q4f16",
          progress_callback: function (info) {
            if (info.status === "progress") {
              self.postMessage({
                type: "status",
                message:
                  "Téléchargement : " +
                  info.file +
                  " — " +
                  info.progress.toFixed(1) +
                  "%",
              });
            }
          },
        },
      );
    }

    const messages = [
      {
        role: "system",
        content: "Tu es un assistant utile. Réponds en français.",
      },
      {
        role: "user",
        content: texte,
      },
    ];

    self.postMessage({
      type: "status",
      message: "Génération avec WebGPU...",
    });

    const streamer = new TextStreamer(generator.tokenizer, {
      skip_prompt: true,
      skip_special_tokens: true,
      callback_function: function (texteGenere) {
        self.postMessage({
          type: "token",
          text: texteGenere,
        });
      },
    });

    await generator(messages, {
      max_new_tokens: 1024,
      do_sample: false,
      streamer,
    });

    self.postMessage({ type: "done" });
  } catch (erreur) {
    self.postMessage({
      type: "error",
      message: erreur.message || String(erreur),
    });
  }
});
