# OidcToken

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OidcToken extends OIntPtr`

API for accessing information returned by OpenId Connect(OIDC) authentication protocol The OidcToken class is used for accessing claims returned by your OpenId Connect Provider during the Logon Users Authentication process. Openlink Automatically verifies that the Tokens are valid and that the Logon User exists in the Personnel Table. A successful logon with an OpenId Connect provider will return an id token and an access token containing user claims. This API is designed to access those claims and to be used in conjunction with a Logon Operation Service. When used with a Pre-Process Logon plugin, you can inspect additional claims that can be used to determine whether the user should be allowed to continue the logon process or not. The claims returned from the Authentication are available in the OidcToken object by key value look up and associated helper methods for well-known claims. Example usage: Does the user belong to a specific Active Directory group or Openlink Security Group? Does this trader belong to the "Openlink_Trader_V24_0" Group to access the Openlink Production environment?

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static OidcToken wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `destroy`

```java
public void destroy()
```

Frees the OidcToken object MINIMUM_SYSTEM_VERSION: V24

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_destroyPtr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table ret = context.getReturnTable(); ret.setInt("block", 1, 0); // Default result to OK OidcToken h = OidcResponse.init(argt).getAccessToken(); Table group= h.getGroups(); if( 1 > groups.unsortedFindString(1, "Openlink_Dev_User", SEARCH_CASE_ENUM.CASE_INSENSITIVE ) ) { // set result to failure and explain ret.setInt("block", 1, 1); // BLOCK AND FAIL PREPROCESS_PLUGIN_BLOCK_STATUS_BLOCK_AND_FAIL ret.setString("error_messsage",1, "Denied due to group issues"); } h.destroy(); } }

### `getStringByName`

```java
public java.lang.String getStringByName(java.lang.String name) throws OException
```

Returns the claim value as a string from the OidcToken object MINIMUM_SYSTEM_VERSION: V24

**Parameters**
- name - The name of the claim to return from the OidcToken object as a string

**Returns:** Returns the string on success, and throws exception on failure.

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getStringByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.oprint("str=" + h.getStringByName("email") ); h.destroy(); } }

### `getDateByName`

```java
public OLF_RETURN_CODE getDateByName(java.lang.String name, ODateTime res_buffer) throws OException
```

Returns a date interpretation of a date type claim MINIMUM_SYSTEM_VERSION: V24

**Parameters**
- name - The name of the date type claim to return from the OidcToken object
- res_buffer - An instance of a ODateTime object to receive the result into

**Returns:** Returns an OLF_RETURN_CODE on success, and throws exception on failure.

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** OLF_OIDC_GetDateByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); ODateTime dt = new ODateTime(); h.getDateByName("exp", dt); OConsole.oprint("date=" + dt); h.destroy(); } }

### `getArrayByName`

```java
public Table getArrayByName(java.lang.String name) throws OException
```

Returns a table with one column having same name as the claim requested and one row per value MINIMUM_SYSTEM_VERSION: V24

**Parameters**
- name - The name of the array type claim to return from the OidcToken object

**Returns:** Table object containing rows of strings from the OidcToken object, typical usage is to inspect the groups or roles claims returned by your OIDC provider

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getArrayByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); Table tab = h.getArrayByName("group"); int hou_ix = tab.unsortedFindString(1, "OLF_USER", SEARCH_CASE_ENUM.CASE_INSENSITIVE); h.destroy(); } }

### `getLongByName`

```java
public long getLongByName(java.lang.String name) throws OException
```

Returns a string containing the value of the claim specified MINIMUM_SYSTEM_VERSION: V24

**Parameters**
- name - The name of the claim value to return from the OidcToken object

**Returns:** long value of claim in the OidcToken object

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getLongByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("exp as a long=" + h.getLongByName("exp") ) ; h.destroy(); } }

### `getKeyValue`

```java
public java.lang.String getKeyValue(java.lang.String key) throws OException
```

Returns a string containing the value of the key specified by the user MINIMUM_SYSTEM_VERSION: V24

**Parameters**
- key - The name of the claim to return from the OidcToken object

**Returns:** String representation of any OidcToken object claim

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getKeyValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("prop=" + h.getKeyValue("aud") ) ; OConsole.println("prop=" + h.getKeyValue("iat") ) ; OConsole.println("prop=" + h.getKeyValue("group") ) ; h.destroy(); } }

### `getAudience`

```java
public java.lang.String getAudience() throws OException
```

Gets the audience id claim from the OidcToken object. MINIMUM_SYSTEM_VERSION: V24

**Returns:** The audience id claim on success, throws exception on failure

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** OLF_OIDC_GetAudience

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Aud=" + h.getAudience() ) ; h.destroy(); } }

### `getIssuer`

```java
public java.lang.String getIssuer() throws OException
```

Gets the issuer claim from the OidcToken object. MINIMUM_SYSTEM_VERSION: V24

**Returns:** The issuer claim on success, throws exception on failure

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** OLF_OIDC_GetIssuer

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Issuer=" + h.getIssuer() ) ; h.destroy(); } }

### `getName`

```java
public java.lang.String getName() throws OException
```

Gets the name claim from the OidcToken object. MINIMUM_SYSTEM_VERSION: V24

**Returns:** The name claim on success, throws exception on failure

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** OLF_OIDC_GetName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Name=" + h.getName() ) ; h.destroy(); } }

### `getEmail`

```java
public java.lang.String getEmail() throws OException
```

Gets the email claim from the OidcToken object. MINIMUM_SYSTEM_VERSION: V24

**Returns:** The email claim on success, throws exception on failure

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** OLF_OIDC_GetEmail

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Email Name=" + h.getEmail() ) ; h.destroy(); } }

### `getUniqueName`

```java
public java.lang.String getUniqueName() throws OException
```

Gets the unique name claim from the OidcToken object. MINIMUM_SYSTEM_VERSION: V24

**Returns:** The unique name claim on success, throws exception on failure

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** OLF_OIDC_GetUniqueName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Unique Name=" + h.getUniqueName() ) ; h.destroy(); } }

### `getApplicationId`

```java
public java.lang.String getApplicationId() throws OException
```

Returns a string containing the OIDC application id MINIMUM_SYSTEM_VERSION: V24

**Returns:** String containing OIDC application id

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** OLF_OIDC_GetApplicationId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("app id=" + h.getApplicationId() ) ; h.destroy(); } }

### `getScopes`

```java
public java.lang.String getScopes() throws OException
```

Returns a string containing the scopes claim MINIMUM_SYSTEM_VERSION: V24

**Returns:** String containing scopes claim

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** OLF_OIDC_GetScopes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("scopes=" + h.getScopes() ) ; h.destroy(); } }

### `getIssuedDate`

```java
public ODateTime getIssuedDate() throws OException
```

Returns an ODateTime object containing the issued date claim MINIMUM_SYSTEM_VERSION: V24

**Returns:** ODateTime object containing issued date

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getIssuedDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("issued date=" + h.getIssuedDate() ) ; h.destroy(); } }

### `getNotBeforeDate`

```java
public ODateTime getNotBeforeDate() throws OException
```

Returns an ODateTime object containing the 'not before' date claim MINIMUM_SYSTEM_VERSION: V24

**Returns:** ODateTime object containing 'not before' date

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getNotBeforeDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("nbf=" + h.getNotBeforeDate() ) ; h.destroy(); } }

### `getExpirationDate`

```java
public ODateTime getExpirationDate() throws OException
```

Returns an ODateTime object containing the expiration date claim MINIMUM_SYSTEM_VERSION: V24

**Returns:** ODateTime object containing expiration date

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getExpirationDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("expiration date=" + h.getExpirationDate() ) ; h.destroy(); } }

### `getAuthenticationDate`

```java
public ODateTime getAuthenticationDate() throws OException
```

Returns an ODateTime object containing the authentication date claim MINIMUM_SYSTEM_VERSION: V24

**Returns:** ODateTime object containing authentication date

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getAuthenticationDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("auth date=" + h.getAuthenticationDate() ) ; h.destroy(); } }

### `getGroups`

```java
public Table getGroups() throws OException
```

Returns a Table object containing the group array claim MINIMUM_SYSTEM_VERSION: V24

**Returns:** Table object containing all members of the group claim

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); Table group= h.getGroups(); OConsole.println("groups item count=" + group.getNumRows() ) ; h.destroy(); } }

### `getRoles`

```java
public Table getRoles() throws OException
```

Returns a Table object containing the roles array claim MINIMUM_SYSTEM_VERSION: V24

**Returns:** Table object containing all members of the roles claim

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_getRoles

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); Table roles = h.getRoles(); OConsole.println("roles items=" + roles.getNumRows() ) ; h.destroy(); } }

### `getAsTable`

```java
public Table getAsTable() throws OException
```

Returns a Table object containing a column for each name in the OidcToken object. Arrays are represented as nested, single column table with same column name as their parent column. MINIMUM_SYSTEM_VERSION: V24

**Returns:** Table object containing all name/values from this OidcToken

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OIDC_copyToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); Table roles = h.getAsTable() OConsole.println("roles items=" + roles.getNumRows() ) ; h.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table ret = context.getReturnTable(); ret.setInt("block", 1, 0); // Default result to OK OidcToken h = OidcResponse.init(argt).getAccessToken(); Table group= h.getGroups(); if( 1 > groups.unsortedFindString(1, "Openlink_Dev_User", SEARCH_CASE_ENUM.CASE_INSENSITIVE ) ) { // set result to failure and explain ret.setInt("block", 1, 1); // BLOCK AND FAIL PREPROCESS_PLUGIN_BLOCK_STATUS_BLOCK_AND_FAIL ret.setString("error_messsage",1, "Denied due to group issues"); } h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.oprint("str=" + h.getStringByName("email") ); h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); ODateTime dt = new ODateTime(); h.getDateByName("exp", dt); OConsole.oprint("date=" + dt); h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); Table tab = h.getArrayByName("group"); int hou_ix = tab.unsortedFindString(1, "OLF_USER", SEARCH_CASE_ENUM.CASE_INSENSITIVE); h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("exp as a long=" + h.getLongByName("exp") ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("prop=" + h.getKeyValue("aud") ) ; OConsole.println("prop=" + h.getKeyValue("iat") ) ; OConsole.println("prop=" + h.getKeyValue("group") ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Aud=" + h.getAudience() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Issuer=" + h.getIssuer() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Name=" + h.getName() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Email Name=" + h.getEmail() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("Unique Name=" + h.getUniqueName() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("app id=" + h.getApplicationId() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("scopes=" + h.getScopes() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("issued date=" + h.getIssuedDate() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("nbf=" + h.getNotBeforeDate() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("expiration date=" + h.getExpirationDate() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); OConsole.println("auth date=" + h.getAuthenticationDate() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); Table group= h.getGroups(); OConsole.println("groups item count=" + group.getNumRows() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); Table roles = h.getRoles(); OConsole.println("roles items=" + roles.getNumRows() ) ; h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); Table roles = h.getAsTable() OConsole.println("roles items=" + roles.getNumRows() ) ; h.destroy(); } }
```

## Provenance

Embedded pages: `OidcToken.html`, `OidcToken_1.html`
