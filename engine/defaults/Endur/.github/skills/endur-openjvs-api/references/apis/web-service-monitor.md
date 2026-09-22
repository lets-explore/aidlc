# WebServiceMonitor

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class WebServiceMonitor extends java.lang.Object`

This class contains methods to help monitor the web services.

## Constructors

### `WebServiceMonitor`

```java
public WebServiceMonitor()
```

No description documented.

## Methods

### `login`

```java
public static Table login() throws OException
```

Gets initial data, including licensing information, when a user logs into the WebMonitor web application. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** WEBMON_Login

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = WebServiceMonitor.login(); } }

### `logout`

```java
public static int logout() throws OException
```

Requires any cleanup required when a user logs out of the WebMonitor web application. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** WEBMON_Logout

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; i = WebServiceMonitor.logout(); } }

### `addReserveEngine`

```java
public static int addReserveEngine(java.lang.String cluster_name, java.lang.String cluster_type, int runsite_id) throws OException
```

Adds a reserve engine to a Domain Cluster or a Connex Cluster from the pool of reserve engines on a runsite. Security: Requires license for feature code WebMonitor Requires security privilege for Services Manager. GUI: Services Manager / Domain Grid tab / Monitor Services Manager / Connex Grid tab / Monitor MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cluster_name - String , the name of the cluster that is getting an additional (reserve) engine.
- cluster_type - String , the type of cluster ("cluster" or "domain" for domain cluster; "connex" or "oc" for connex cluster
- runsite_id - int , the id number of the runsite that hosts the reserve engine.

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** WEBMON_AddReserveEngine

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); WebServiceMonitor.addReserveEngine("Default", "Connex", 20021); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = WebServiceMonitor.login(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; i = WebServiceMonitor.logout(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); WebServiceMonitor.addReserveEngine("Default", "Connex", 20021); } }
```

## Provenance

Embedded pages: `WebServiceMonitor.html`, `WebServiceMonitor_1.html`
