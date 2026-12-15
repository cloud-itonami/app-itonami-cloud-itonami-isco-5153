import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InspectionRobot } from './InspectionRobot.js';
import type { TenantServiceAgreement } from './TenantServiceAgreement.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CaretakerPractice {
  export type PropertyKeys =
    | 'activeServiceAgreements'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'licenseExpiry'
    | 'practiceId'
    | 'practiceName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedRobots: InspectionRobot.ObjectSet;
    readonly heldAgreements: TenantServiceAgreement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveServiceAgreements'
     */
    readonly activeServiceAgreements: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseExpiry'
     */
    readonly licenseExpiry: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PracticeId'
     */
    readonly practiceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PracticeName'
     */
    readonly practiceName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CaretakerPractice, CaretakerPractice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaretakerPractice.Props = keyof CaretakerPractice.Props,
  > = $Osdk.Instance<CaretakerPractice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaretakerPractice.Props = keyof CaretakerPractice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CaretakerPractice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CaretakerPractice';
  primaryKeyApiName: 'practiceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CaretakerPractice.ObjectSet;
    props: CaretakerPractice.Props;
    linksType: CaretakerPractice.Links;
    strictProps: CaretakerPractice.StrictProps;
    requiredProps: 'practiceId';
    apiName: 'CaretakerPractice';
    description: 'An independent building caretaker business entity that owns maintenance records, safety logs, and tenant-facing service agreements.';
    displayName: 'Caretaker Practice';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedRobots: $ObjectMetadata.Link<InspectionRobot, true>;
      heldAgreements: $ObjectMetadata.Link<TenantServiceAgreement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'practiceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveServiceAgreements'
       */
      activeServiceAgreements: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseExpiry'
       */
      licenseExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PracticeId'
       */
      practiceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PracticeName'
       */
      practiceName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CaretakerPractice';
    status: 'ACTIVE';
    titleProperty: 'practiceId';
    type: 'object';
    visibility: undefined;
  };
}

export const CaretakerPractice = {
  type: 'object',
  apiName: 'CaretakerPractice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'practiceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CaretakerPractice',
  },
} satisfies CaretakerPractice & { internalDoNotUseMetadata: { rid: string } } as CaretakerPractice;
