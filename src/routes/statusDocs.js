/**
 * @swagger
 * /status:
 *   get:
 *     summary: Consulta o status da API
 *     tags: [Status]
 *     responses:
 *       200:
 *         description: Status da API consultado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/ApiStatus'
 */
