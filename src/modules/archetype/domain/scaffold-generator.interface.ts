export interface IScaffoldGeneratorService {
  generateScaffold(
    pattern: string,
    className: string,
    packageName: string,
    outputPath: string,
  ): Promise<void>;
}
