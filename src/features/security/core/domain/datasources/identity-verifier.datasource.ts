/** The device checks the identity. The app never receives the fingerprint, the face or the PIN. */
export abstract class IdentityVerifierDatasource {
    /** False when the device has no screen lock. */
    public abstract checkIsAvailable(): Promise<boolean>;
    /** False when the user cancels. */
    public abstract verify(): Promise<boolean>;
}
