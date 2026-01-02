"use client";

import { useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://redbox-ia-api.vercel.app";

  export default function RedboxPlayground() {
    const [prompt, setPrompt] = useState("");
      const [loading, setLoading] = useState(false);
        const [result, setResult] = useState<any>(null);
          const [error, setError] = useState<string>("");

            async function handleGenerate() {
                setError("");
                    setResult(null);

                        const p = prompt.trim();
                            if (!p) {
                                  setError("Digite um prompt.");
                                        return;
                                            }

                                                setLoading(true);
                                                    try {
                                                          const res = await fetch(`${API_URL}/api/generate-project`, {
                                                                  method: "POST",
                                                                          headers: { "Content-Type": "application/json" },
                                                                                  body: JSON.stringify({ prompt: p }),
                                                                                        });

                                                                                              const data = await res.json().catch(() => ({}));

                                                                                                    if (!res.ok) {
                                                                                                            const msg =
                                                                                                                      data?.error ||
                                                                                                                                data?.message ||
                                                                                                                                          `Erro HTTP ${res.status} ao chamar a API.`;
                                                                                                                                                  throw new Error(msg);
                                                                                                                                                        }

                                                                                                                                                              setResult(data);
                                                                                                                                                                  } catch (e: any) {
                                                                                                                                                                        setError(e?.message || "Erro ao chamar a API.");
                                                                                                                                                                            } finally {
                                                                                                                                                                                  setLoading(false);
                                                                                                                                                                                      }
                                                                                                                                                                                        }

                                                                                                                                                                                          return (
                                                                                                                                                                                              <main style={{ padding: 24, maxWidth: 700 }}>
                                                                                                                                                                                                    <h1>Redbox IA</h1>

                                                                                                                                                                                                          <p style={{ opacity: 0.8, marginTop: 8 }}>
                                                                                                                                                                                                                  API: <code>{API_URL}</code>
                                                                                                                                                                                                                        </p>

                                                                                                                                                                                                                              <textarea
                                                                                                                                                                                                                                      placeholder="Descreva o projeto que você quer criar..."
                                                                                                                                                                                                                                              value={prompt}
                                                                                                                                                                                                                                                      onChange={(e) => setPrompt(e.target.value)}
                                                                                                                                                                                                                                                              style={{ width: "100%", height: 120, marginTop: 12 }}
                                                                                                                                                                                                                                                                    />

                                                                                                                                                                                                                                                                          <button
                                                                                                                                                                                                                                                                                  onClick={handleGenerate}
                                                                                                                                                                                                                                                                                          disabled={loading}
                                                                                                                                                                                                                                                                                                  style={{ marginTop: 12, padding: "10px 16px" }}
                                                                                                                                                                                                                                                                                                        >
                                                                                                                                                                                                                                                                                                                {loading ? "Gerando..." : "Gerar projeto"}
                                                                                                                                                                                                                                                                                                                      </button>

                                                                                                                                                                                                                                                                                                                            {error && (
                                                                                                                                                                                                                                                                                                                                    <div style={{ marginTop: 12, color: "crimson" }}>
                                                                                                                                                                                                                                                                                                                                              <b>Erro:</b> {error}
                                                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                                                            )}

                                                                                                                                                                                                                                                                                                                                                                  {result && (
                                                                                                                                                                                                                                                                                                                                                                          <pre
                                                                                                                                                                                                                                                                                                                                                                                    style={{
                                                                                                                                                                                                                                                                                                                                                                                                marginTop: 16,
                                                                                                                                                                                                                                                                                                                                                                                                            padding: 12,
                                                                                                                                                                                                                                                                                                                                                                                                                        background: "#111",
                                                                                                                                                                                                                                                                                                                                                                                                                                    color: "#0f0",
                                                                                                                                                                                                                                                                                                                                                                                                                                                whiteSpace: "pre-wrap",
                                                                                                                                                                                                                                                                                                                                                                                                                                                            overflowX: "auto",
                                                                                                                                                                                                                                                                                                                                                                                                                                                                      }}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                              >
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        {JSON.stringify(result, null, 2)}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </pre>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      )}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          </main>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            }