# Management

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Management extends java.lang.Object`

This class exposes a monitoring and management API to toolkit applications

## Constructors

### `Management`

```java
public Management()
```

No description documented.

## Methods

### `getSessionTable`

```java
public static Table getSessionTable() throws OException
```

Gets the sessions table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns session information table.

**Throws**
- OException

**AvsFunction:** MANAGEMENT_getSessionTable

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getSessionTable() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getDomainServicesTable`

```java
public static Table getDomainServicesTable() throws OException
```

Get the domain services status table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Domain services table

**Throws**
- OException

**AvsFunction:** MANAGEMENT_getDomainServicesTable

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getDomainServicesTable() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getGridSchedulerTable`

```java
public static Table getGridSchedulerTable() throws OException
```

Get the grid scheduler status table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Grid scheduler table

**Throws**
- OException

**AvsFunction:** MANAGEMENT_getGridSchedulerTable

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getGridSchedulerTable() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getGridClusterStatus`

```java
public static Table getGridClusterStatus() throws OException
```

Get the grid cluster status table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Grid cluster table

**Throws**
- OException

**AvsFunction:** MANAGEMENT_getGridClusterStatus

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getGridClusterStatus() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getExecutionLogTable`

```java
public static Table getExecutionLogTable(int from_date, int end_date) throws OException
```

Get the execution log table containing only those entries on or between the specified dates. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- from_date -
- end_date -

**Returns:** Execution log table.

**Throws**
- OException

**AvsFunction:** MANAGEMENT_getExecutionLogTable

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); int start_date = 2455344 ; int end_date = 2455345 ; Table u = Management.getExecutionLogTable(start_date,end_date); u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `attachECOMListeners`

```java
public static void attachECOMListeners() throws OException
```

Attach internal ecom listener to listen for service/workflow status messages and forward them as new ECOM messages containing XML describing the forwarded event. This method is for internal use only. MINIMUM_SYSTEM_VERSION: V10R1

**Throws**
- OException

**AvsFunction:** MANAGEMENT_AttachECOMListeners

**Example:** //This method is for internal use only

### `getConnexServicesTable`

```java
public static Table getConnexServicesTable() throws OException
```

Get an extended version of the connex services table which contains the clusters, engines and any queue statistics. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** modified connex services table

**Throws**
- OException

**AvsFunction:** MANAGEMENT_GetConnexServicesTable

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getConnexServicesTable() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getConnexHealth`

```java
public static Table getConnexHealth() throws OException
```

Return the current health of connex as a table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** connex health

**Throws**
- OException

**AvsFunction:** MANAGEMENT_GetConnexHealth

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getConnexHealth() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getWorkflowStatus`

```java
public static Table getWorkflowStatus() throws OException
```

Return a table containing the current and/or last status of all workflows and jobs. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Table containing the status for jobs and workflows.

**Throws**
- OException

**AvsFunction:** MANAGEMENT_GetWorkflowStatus

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getWorkflowStatus() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getServerNodeStatus`

```java
public static Table getServerNodeStatus() throws OException
```

Retrieves a table containing the status of all server nodes. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** A table containing the status of all server nodes.

**Throws**
- OException

**AvsFunction:** MANAGEMENT_GetServerNodeStatus

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getServerNodeStatus() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getServerNodeHealth`

```java
public static Table getServerNodeHealth() throws OException
```

Retruns a table containing metrics regarding the current Health of all Server Nodes. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Table containing metrics regarding server node health.

**Throws**
- OException

**AvsFunction:** MANAGEMENT_GetServerNodeHealth

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getServerNodeHealth() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getConnexServicesTableWithHospital`

```java
public static Table getConnexServicesTableWithHospital() throws OException
```

Retrieves a version of the connex services status table which contains the clusters, engines message hospiltal, and any queue statistics. MINIMUM_SYSTEM_VERSION: V10R1

**Throws**
- OException

**AvsFunction:** MANAGEMENT_GetConnexServicesTableWithHospital

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getConnexServicesTableWithHospital() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getOpServiceLog`

```java
public static Table getOpServiceLog(int stale_event_time) throws OException
```

Retrieves the most currrent entries in the Op Services detail log. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- stale_event_time - Rerieve events starting from the number of minutes in the past specified by this value.

**Returns:** The method returns null on error.

**Throws**
- OException

**AvsFunction:** MANAGEMENT_GetOpServiceLog

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); // retrieve op service events that occured in the past 10 mins Table u = Management.getOpServiceLog(10) ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getOpServiceStatus`

```java
public static Table getOpServiceStatus() throws OException
```

Gets a table containing the status of OP services MINIMUM_SYSTEM_VERSION: V10R1

**Throws**
- OException

**AvsFunction:** MANAGEMENT_GetOpServiceStatus

**Example:** // sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getOpServiceStatus() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getSpreadServerStatus`

```java
public static Table getSpreadServerStatus() throws OException
```

The method queries all spread servers from the current Endur sessions spread configuration file for all the detailed spread server specifics and returns them as a Table. MINIMUM_SYSTEM_VERSION: V22

**Returns:** On success the method returns a Table object with the details of the spread servers. If the server does not respond, an ERROR status value is returned in the table. In case of unexpected network errors, a NULL may be returned.

**Throws**
- OException - Exceptions can be thrown in case of unexpected errors.

**AvsFunction:** MANAGEMENT_GetSpreadServerStatus

**Example:** package JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getSpreadServerStatus(); u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

### `getSpreadServerStatus`

```java
public static Table getSpreadServerStatus(java.lang.String server) throws OException
```

The method queries the indicated spread server for all the detailed spread server specifics and returns them as a Table. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- server - The spread server's IP and port number.

**Returns:** On success the method returns a Table object with the details of the spread server. If the server does not respond, an ERROR status value is returned in the table. In case of unexpected network errors, a NULL may be returned.

**Throws**
- OException - Exceptions can be thrown in case of unexpected errors.

**AvsFunction:** MANAGEMENT_GetSpreadServerStatus

**Example:** package JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getSpreadServerStatus("127.0.0.1:14803"); u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }

## Source examples

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getSessionTable() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getDomainServicesTable() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getGridSchedulerTable() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getGridClusterStatus() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); int start_date = 2455344 ; int end_date = 2455345 ; Table u = Management.getExecutionLogTable(start_date,end_date); u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
//This method is for internal use only
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getConnexServicesTable() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getConnexHealth() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getWorkflowStatus() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getServerNodeStatus() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getServerNodeHealth() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getConnexServicesTableWithHospital() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); // retrieve op service events that occured in the past 10 mins Table u = Management.getOpServiceLog(10) ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
// sample code for Java Toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getOpServiceStatus() ; u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
package JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getSpreadServerStatus(); u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

```java
package JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.Management ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); Table u = Management.getSpreadServerStatus("127.0.0.1:14803"); u.viewTable(); javaToolkit.detachApp(); } catch (OException e) { e.printStackTrace(); } } }
```

## Provenance

Embedded pages: `Management.html`, `Management_1.html`
