import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
      const body = await req.json();

          return NextResponse.json({
                ok: true,
                      message: "API generate-project funcionando",
                            promptRecebido: body?.prompt ?? null,
                                  hasOpenAIKey: Boolean(process.env.OPENAI_API_KEY),
                                        hasHFToken: Boolean(process.env.HF_TOKEN),
                                            });
                                              } catch (error) {
                                                  return NextResponse.json(
                                                        { error: "Erro interno", details: String(error) },
                                                              { status: 500 }
                                                                  );
                                                                    }
                                                                    }

                                                                    export async function GET() {
                                                                      return NextResponse.json(
                                                                          { error: "Use POST" },
                                                                              { status: 405 }
                                                                                );
                                                                                }