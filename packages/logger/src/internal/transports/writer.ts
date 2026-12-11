import { Formatter, LogRecord, Transport } from "../core.js";

export type LogWriter = (output: string, log: LogRecord) => void;

export class WriterTransport implements Transport {
  constructor(
    public formatter: Formatter,
    private readonly write: LogWriter,
  ) {}

  capture(log: LogRecord): void {
    this.write(this.formatter.format(log), log);
  }
}
