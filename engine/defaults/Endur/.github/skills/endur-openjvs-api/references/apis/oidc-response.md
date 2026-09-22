# OidcResponse

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OidcResponse extends OIntPtr`

The OidcResponse class is used for accessing the JSON Web Tokens(JWT) returned by your OpenId Connect Provider during the Logon Users authentication process. Openlink Automatically verifies that the Tokens are valid and that the Logon User exists in the Personnel Table. A successful logon with an OpenId Connect provider will return an id token and an access token containing user claims. This API is designed to access those JWT id and access tokens as OidcToken objects, which can be used in conjunction with a Logon Operation Service. When used with a Pre-Process Logon plugin, you can inspect additional claims that can be used to determine whether the user should be allowed to continue the logon process or not. The claims returned from the authentication are available in the OIDC object by key value look up and associated helper methods for well-known claims. Example usage: Does the user belong to a specific Active Directory group or Openlink Security Group? Does this trader belong to the "Openlink_Trader_V24_0" Group to access the Openlink Production environment?

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static OidcResponse wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `destroy`

```java
public void destroy()
```

Frees an OidcResponse type object MINIMUM_SYSTEM_VERSION: V24

**Throws**
- OException - Does not throw an exception

**AvsFunction:** SCRIPT_OidcResponse_destroyPtr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); h.destroy(); } }

### `getAccessToken`

```java
public OidcToken getAccessToken() throws OException
```

Returns the access token claims as an OidcToken object from OIDC authentication process MINIMUM_SYSTEM_VERSION: V24

**Returns:** Returns an OidcToken object with access token claims from the OIDC authentication process

**Throws**
- OException - Throws OException if the returned json object could not be parsed or did not exist

**AvsFunction:** SCRIPT_OidcResponse_getAccessToken

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken accessToken = OidcResponse.init(argt).getAccessToken(); OConsole.println("Logged in unique_name is:" + accessToken.getUniqueName() ); accessToken.destroy(); } }

### `getIdToken`

```java
public OidcToken getIdToken() throws OException
```

Returns the id token claims as an OidcToken object from OIDC authentication process MINIMUM_SYSTEM_VERSION: V24

**Returns:** Returns an OidcToken object with id token claims from OIDC

**Throws**
- OException - Throws OException if the returned json object could not be parsed or did not exist

**AvsFunction:** SCRIPT_OidcResponse_getIdToken

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken idToken = OidcResponse.init(argt).getIdToken(); OConsole.println("Logged in unique_name is:" + idToken.getUniqueName() ); idToken.destroy(); } }

### `init`

```java
public static OidcResponse init( Table argt) throws OException
```

Creates an OidcResponse type object from the argt table in a Pre/Post Logon Ops Service plugin. Use the object to access id and access token as an OidcToken type objects that facilitate access to the claims returned from the OpenId Connect authentication MINIMUM_SYSTEM_VERSION: V24

**Parameters**
- argt -

**Returns:** OLF_RETURN_SUCCEED on success, and throws exception on failure

**Throws**
- OException - Throws com.olf.openjvs.OException in case of failure

**AvsFunction:** SCRIPT_OidcResponse_createFromArgt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table ret = context.getReturnTable(); ret.setInt("block", 1, 0); // Default result to OK OidcToken h = OidcResponse.init(argt).getAccessToken(); Table group= h.getGroups(); if( 1 > groups.unsortedFindString(1, "Openlink_Trader_V24_0", SEARCH_CASE_ENUM.CASE_INSENSITIVE ) ) { // set result to failure and explain ret.setInt("block", 1, 1); // BLOCK AND FAIL PREPROCESS_PLUGIN_BLOCK_STATUS_BLOCK_AND_FAIL ret.setString("error_messsage",1, "Denied due to group issues"); } h.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken h = OidcResponse.init(argt).getAccessToken(); h.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken accessToken = OidcResponse.init(argt).getAccessToken(); OConsole.println("Logged in unique_name is:" + accessToken.getUniqueName() ); accessToken.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); OidcToken idToken = OidcResponse.init(argt).getIdToken(); OConsole.println("Logged in unique_name is:" + idToken.getUniqueName() ); idToken.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; import com.olf.openrisk.calendar.DateTime; import com.olf.unittestrunner.*; public class OlfTestOIDC implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table ret = context.getReturnTable(); ret.setInt("block", 1, 0); // Default result to OK OidcToken h = OidcResponse.init(argt).getAccessToken(); Table group= h.getGroups(); if( 1 > groups.unsortedFindString(1, "Openlink_Trader_V24_0", SEARCH_CASE_ENUM.CASE_INSENSITIVE ) ) { // set result to failure and explain ret.setInt("block", 1, 1); // BLOCK AND FAIL PREPROCESS_PLUGIN_BLOCK_STATUS_BLOCK_AND_FAIL ret.setString("error_messsage",1, "Denied due to group issues"); } h.destroy(); } }
```

## Provenance

Embedded pages: `OidcResponse.html`, `OidcResponse_1.html`
