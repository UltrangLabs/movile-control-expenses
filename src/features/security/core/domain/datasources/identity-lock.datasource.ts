export abstract class IdentityLockDatasource {
    public abstract getIsEnabled(): Promise<boolean>;
    public abstract saveIsEnabled(isEnabled: boolean): Promise<void>;
}
