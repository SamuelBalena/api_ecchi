const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Ecchi Blog",
      version: "1.0.0",
      description: "Documentacao da API do blog"
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor local"
      }
    ],
    components: {
      schemas: {
        ApiSuccessResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success"
            },
            message: {
              type: "string",
              example: "Operacao realizada com sucesso"
            },
            data: {
              nullable: true,
              description: "Dados retornados pela rota, quando existir"
            }
          }
        },
        ApiErrorResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "error"
            },
            message: {
              type: "string",
              example: "Mensagem explicando o erro"
            }
          }
        },
        ApiStatus: {
          type: "object",
          properties: {
            api: {
              type: "string",
              example: "online"
            },
            database: {
              type: "string",
              example: "connected"
            },
            timestamp: {
              type: "string",
              example: "2026-06-04T12:00:00.000Z"
            }
          }
        },
        Post: {
          type: "object",
          required: ["difficulty", "coverImage", "language", "text"],
          properties: {
            _id: {
              type: "string",
              example: "665f4a50a54a7e1b8f9c0001"
            },
            title: {
              type: "object",
              properties: {
                pt: {
                  type: "string",
                  example: "Titulo em PT"
                },
                en: {
                  type: "string",
                  example: "Title in EN"
                },
                jp: {
                  type: "string",
                  example: "Titulo em JP"
                }
              }
            },
            content: {
              type: "object",
              description: "Conteudo estruturado do Editor.js por idioma",
              additionalProperties: {
                type: "object"
              },
              example: {
                pt: {
                  time: 1781160000000,
                  blocks: [
                    {
                      id: "abc123",
                      type: "paragraph",
                      data: {
                        text: "Texto com <b>formatacao</b>."
                      }
                    }
                  ],
                  version: "2.31.0"
                },
                en: {
                  time: 0,
                  blocks: [],
                  version: "2.31.0"
                },
                jp: {
                  time: 0,
                  blocks: [],
                  version: "2.31.0"
                }
              }
            },
            difficulty: {
              type: "string",
              example: "facil"
            },
            collectionId: {
              type: "string",
              nullable: true,
              example: "665f4a50a54a7e1b8f9c0002"
            },
            coverImage: {
              type: "string",
              example: "https://site.com/capa.jpg"
            },
            language: {
              type: "string",
              example: "pt-BR"
            },
            text: {
              type: "string",
              example: "Texto do post"
            },
            images: {
              type: "array",
              items: {
                type: "string"
              },
              example: ["https://site.com/imagem-1.jpg"]
            }
          }
        },
        Collection: {
          type: "object",
          required: ["name"],
          properties: {
            _id: {
              type: "string",
              example: "665f4a50a54a7e1b8f9c0002"
            },
            name: {
              type: "string",
              example: "Nome da colecao"
            },
            description: {
              type: "string",
              example: "Descricao opcional"
            }
          }
        },
        User: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            _id: {
              type: "string",
              example: "665f4a50a54a7e1b8f9c0003"
            },
            name: {
              type: "string",
              example: "Admin"
            },
            email: {
              type: "string",
              example: "admin@email.com"
            },
            password: {
              type: "string",
              example: "123456"
            },
            role: {
              type: "string",
              enum: ["USUARIO", "ADMIN"],
              example: "ADMIN"
            }
          }
        }
      }
    }
  },
  apis: ["./src/routes/*.js"]
};

module.exports = swaggerJsdoc(options);
