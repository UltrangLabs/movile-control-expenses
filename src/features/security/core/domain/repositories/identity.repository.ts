export abstract class IdentityRepository {
    public abstract getIsLockEnabled(): Promise<boolean>;
    public abstract saveIsLockEnabled(isEnabled: boolean): Promise<void>;
    public abstract checkIsVerificationAvailable(): Promise<boolean>;
    public abstract verify(): Promise<boolean>;
}
