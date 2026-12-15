import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CaretakerPractice } from './CaretakerPractice.js';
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

export namespace TenantServiceAgreement {
  export type PropertyKeys =
    | 'agreementId'
    | 'createdAt'
    | 'effectiveFrom'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'monthlyFee'
    | 'practiceId'
    | 'serviceScope'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly holdingPractice: $SingleLinkAccessor<CaretakerPractice>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgreementId'
     */
    readonly agreementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveFrom'
     */
    readonly effectiveFrom: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MonthlyFee'
     */
    readonly monthlyFee: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PracticeId'
     */
    readonly practiceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceScope'
     */
    readonly serviceScope: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TenantServiceAgreement, TenantServiceAgreement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenantServiceAgreement.Props = keyof TenantServiceAgreement.Props,
  > = $Osdk.Instance<TenantServiceAgreement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenantServiceAgreement.Props = keyof TenantServiceAgreement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenantServiceAgreement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenantServiceAgreement';
  primaryKeyApiName: 'agreementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenantServiceAgreement.ObjectSet;
    props: TenantServiceAgreement.Props;
    linksType: TenantServiceAgreement.Links;
    strictProps: TenantServiceAgreement.StrictProps;
    requiredProps: 'agreementId';
    apiName: 'TenantServiceAgreement';
    description: 'A contract between the caretaker practice and a tenant or property owner governing the scope of building caretaking services.';
    displayName: 'Tenant Service Agreement';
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
      holdingPractice: $ObjectMetadata.Link<CaretakerPractice, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'agreementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgreementId'
       */
      agreementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveFrom'
       */
      effectiveFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MonthlyFee'
       */
      monthlyFee: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PracticeId'
       */
      practiceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceScope'
       */
      serviceScope: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TenantServiceAgreement';
    status: 'ACTIVE';
    titleProperty: 'agreementId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenantServiceAgreement = {
  type: 'object',
  apiName: 'TenantServiceAgreement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'agreementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenantServiceAgreement',
  },
} satisfies TenantServiceAgreement & { internalDoNotUseMetadata: { rid: string } } as TenantServiceAgreement;
