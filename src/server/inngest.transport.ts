/**
 * **This transport's id**: what `InngestStrategy.transportId` is, and what binds a handler to it
 * alone in a hybrid application — `@EventPattern(pattern, INNGEST_TRANSPORT)`.
 */
export const INNGEST_TRANSPORT: unique symbol = Symbol.for(
  'nestjs-inngest-transport.inngest',
) as never;
