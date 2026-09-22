# Gateway

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Gateway extends java.lang.Object`

This class provides functions to initializes and log activity of the Gateway for toolkit applications.

## Constructors

### `Gateway`

```java
public Gateway()
```

No description documented.

## Methods

### `Initialize`

```java
public static int Initialize(int oc_id, int instance_num, java.lang.String oc_name, java.lang.String reply_subject, java.lang.String rv_service, java.lang.String rv_network, java.lang.String rv_daemon, IToolkitUpdatePropertiesCallback updatePropertiesCallback, IToolkitClientInitCallback clientInitializeCallback, IToolkitNonFTMemberCallback nonFTMemberCallback, IToolkitFTActivateCallback FTActivateDeactivateCallback) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- oc_id -
- instance_num -
- oc_name -
- reply_subject -
- rv_service -
- rv_network -
- rv_daemon -
- updatePropertiesCallback -
- clientInitializeCallback -
- nonFTMemberCallback -
- FTActivateDeactivateCallback -

**Throws**
- OException

**AvsFunction:** OLF_EnterpriseTK_GatewayInit

### `Initialize`

```java
public static int Initialize(int oc_id, int instance_num, java.lang.String oc_name, java.lang.String reply_subject, java.lang.String rv_service, java.lang.String rv_network, java.lang.String rv_daemon, IToolkitUpdatePropertiesCallback updatePropertiesCallback, IToolkitClientInitCallback clientInitializeCallback, IToolkitNonFTMemberCallback nonFTMemberCallback, IToolkitFTActivateCallback FTActivateDeactivateCallback, ECOM_TYPES ecom_type) throws OException
```

This function is invoked by the Activity Manager that allows toolkit applications to work in the Connex Framework. The function initializes the Gateway for toolkit applications and supports fault tolerance, logging and monitoring of it. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- oc_id - Unique ID for this Gateway given by the Connex Framework when configured to run.
- instance_num - Instance number of this particular Gateway
- oc_name - Process manager name of the Gateway
- reply_subject - Unique address given by Master for P2P communication
- rv_service - Messaging Service Parameter for proper communication to Master
- rv_network - Messaging Network Parameter for proper communication to Master.
- rv_daemon - Messaging Daemon Parameter for proper communication to Master
- updatePropertiesCallback - Callback function that will be called whenever the Gateway is to refresh its properties.
- clientInitializeCallback - Callback function that will be executed after Activity Manager Initialization and once the Gateway is added to a fault tolerant group.
- nonFTMemberCallback - Callback function that will be executed to client application that is not part of a FT Group
- FTActivateDeactivateCallback - Callback function that will be called to client application that is the Active FT Member
- ecom_type - communication type in ECOM_TYPES enum. The following ECOM_TYPES are supported: ECOM_DEFAULT = 0 ECOM_IPC = 1 ECOM_RV = 2 ECOM_SPREAD = 3 ECOM_CMS = 4

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** OLF_EnterpriseTK_GatewayInit

### `LogActivity`

```java
public static int LogActivity( ENUM_OC_ACT_LOG_LEVEL eActivityLevel, ENUM_OC_GATEWAY_ACTIVITY_CODE iActivityCode, java.lang.String pszActivityMsg, ENUM_OC_ACT_DATA_STATE eActivityDataState, Table pszActivityData, java.lang.String szJobId, java.lang.String szClientTag1, java.lang.String szClientTag2, java.lang.String szRecipientName, int saveAsXml) throws OException
```

This function is invoked by the Activity Manager to log all the activities carried out by the Toolkit application in the Gateway. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eActivityLevel - Specifies the level(intensity) of the activity
- iActivityCode - Unique code/ID for the given activity
- pszActivityMsg - Message for the activity
- eActivityDataState - State of the Data for the given activity. Indicates whether data is original or processed or contains errors.
- pszActivityData - Actual Data for the given activity.
- szJobId - Job Id under the toolkit application carrying out this activity.
- szClientTag1 - Additional free form or description text specified by the client (toolkit application) when it logs in to the gateway.
- szClientTag2 - Additional free form or description text specified by the client (toolkit application) when it logs in to the gateway.
- szRecipientName - Name of the toolkit application that is carrying out this activity
- saveAsXml - flag for save as XML

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** OLF_Gateway_LogActivity_SaveAsTableToXML

### `LogActivity`

```java
public static int LogActivity( ENUM_OC_ACT_LOG_LEVEL eActivityLevel, ENUM_OC_GATEWAY_ACTIVITY_CODE iActivityCode, java.lang.String pszActivityMsg, ENUM_OC_ACT_DATA_STATE eActivityDataState, Table pszActivityData, java.lang.String szJobId, java.lang.String szClientTag1, java.lang.String szClientTag2, java.lang.String szRecipientName) throws OException
```

No description documented.

**Parameters**
- eActivityLevel -
- iActivityCode -
- pszActivityMsg -
- eActivityDataState -
- pszActivityData -
- szJobId -
- szClientTag1 -
- szClientTag2 -
- szRecipientName -

**Throws**
- OException

**AvsFunction:** OLF_Gateway_LogActivity_SaveAsTable

### `LogActivity`

```java
public static int LogActivity( ENUM_OC_ACT_LOG_LEVEL eActivityLevel, ENUM_OC_GATEWAY_ACTIVITY_CODE iActivityCode, java.lang.String pszActivityMsg, ENUM_OC_ACT_DATA_STATE eActivityDataState, java.lang.String pszActivityData, java.lang.String szJobId, java.lang.String szClientTag1, java.lang.String szClientTag2, java.lang.String szRecipientName) throws OException
```

This function is invoked by the Activity Manager to log all the activities carried out by the Toolkit application in the Gateway. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eActivityLevel - Specifies the level(intensity) of the activity
- iActivityCode - Unique code/ID for the given activity
- pszActivityMsg - Message for the activity
- eActivityDataState - State of the Data for the given activity. Indicates whether data is original or processed or contains errors.
- pszActivityData - Specifies the format of Data whether it is in XML or String or Table or Object or any other formats.
- szJobId - Job Id under the toolkit application carrying out this activity.
- szClientTag1 - Additional free form or description text specified by the client (toolkit application) when it logs in to the gateway.
- szClientTag2 - Additional free form or description text specified by the client (toolkit application) when it logs in to the gateway.
- szRecipientName - Name of the toolkit application that is carrying out this activity

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** OLF_Gateway_LogActivity_SaveAsString

### `LogActivity`

```java
public static int LogActivity( ENUM_OC_ACT_LOG_LEVEL eActivityLevel, ENUM_OC_GATEWAY_ACTIVITY_CODE iActivityCode, java.lang.String pszActivityMsg, ENUM_OC_ACT_DATA_STATE eActivityDataState, java.lang.String pszActivityData, java.lang.String szJobId, java.lang.String szClientTag1, java.lang.String szClientTag2, java.lang.String szRecipientName, int saveAsXml) throws OException
```

This function is invoked by the Activity Manager to log all the activities carried out by the Toolkit application in the Gateway. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eActivityLevel - Specifies the level(intensity) of the activity
- iActivityCode - Unique code/ID for the given activity
- pszActivityMsg - Message for the activity
- eActivityDataState - State of the Data for the given activity. Indicates whether data is original or processed or contains errors.
- pszActivityData - Actual Data for the given activity.
- szJobId - Job Id under the toolkit application carrying out this activity.
- szClientTag1 - Additional free form or description text specified by the client (toolkit application) when it logs in to the gateway.
- szClientTag2 - Additional free form or description text specified by the client (toolkit application) when it logs in to the gateway.
- szRecipientName - Name of the toolkit application that is carrying out this activity
- saveAsXml -

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** OLF_Gateway_LogActivity_SaveAsXml

### `GetPropertyValue`

```java
public static java.lang.String GetPropertyValue(java.lang.String propertyName) throws OException
```

This function Returns the property value for the given property name, if found else returns failure. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- propertyName - Name of the property for which value is to be fetched.

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** OLF_Gateway_GetPropertyValue

### `AmIActiveFtMember`

```java
public static int AmIActiveFtMember() throws OException
```

This function indicates if the Toolkit Application is the current Active Member of the Fault Tolerant group or not. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** OLF_Gateway_AmIActiveFtMember

## Source examples

No source example documented.

## Provenance

Embedded pages: `Gateway.html`, `Gateway_1.html`
