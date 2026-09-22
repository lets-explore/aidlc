# Reporting

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Reporting extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for running reports. The supported report types are: Report Builder definitions, Report Plans for Report Builder reports, Plans for plugin reports and Plans for RiskPak reports

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static Reporting wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `run`

```java
public int run() throws com.olf.openjvs.OException
```

Runs the report specified when the Repoting object was created. ASSOCIATED_GUI_PROCESS: Reporting Desktop Runner MINIMUM_SYSTEM_VERSION: V18

**Returns:** On success, the run log ID. On failure OException is thrown.

**Throws**
- com.olf.openjvs.OException - OExeception - if the report failed to run.

**AvsFunction:** DxrRunCurrentReport

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportingTest1 implements IScript { public void execute(IContainerContext context) throws OException { Reporting ro = Reporting.createNew("TradesByPortfolio"); ro.run(); ro.dispose(); } }

### `createNew`

```java
public static Reporting createNew(java.lang.String reportName) throws com.olf.openjvs.OException
```

Creates a Reporting object ASSOCIATED_GUI_PROCESS: Reporting Desktop Runner MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- reportName - The name of a Report Builder definition or a Report Plan.

**Returns:** On success a Reporting object. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception.

**AvsFunction:** DxrCreateReportingObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportingTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Create a new Reporting object Reporting ro = Reporting.createNew("TradesByPortfolio"); ro.dispose(); }catch(Exception e) { } } }

### `destroy`

```java
public static void destroy( Reporting Ro_jvsgiveupownership)
```

Destroys a Rporting object ASSOCIATED_GUI_PROCESS: Reporting Desktop Runner MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- Ro_jvsgiveupownership -

**AvsFunction:** DxrDestroyReportingtObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportingTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Create a new Reporting object Reporting ro = Reporting.createNew("TradesByPortfolio"); ro.dispose(); }catch(Exception e) { } } }

### `runReport`

```java
public static int runReport(java.lang.String ReportName) throws com.olf.openjvs.OException
```

Runs the report . ASSOCIATED_GUI_PROCESS: Reporting Desktop Runner MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- ReportName - The name of the report to run .

**Returns:** On success, the run log ID. On failure OException is thrown.

**Throws**
- com.olf.openjvs.OException - OExeception - if the report failed to run.

**AvsFunction:** DxrRunDefinitionOrPlanByNameForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportingTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { Reporting.runReport("AllCashEventsToday"); }catch(Exception e) { } } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportingTest1 implements IScript { public void execute(IContainerContext context) throws OException { Reporting ro = Reporting.createNew("TradesByPortfolio"); ro.run(); ro.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportingTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Create a new Reporting object Reporting ro = Reporting.createNew("TradesByPortfolio"); ro.dispose(); }catch(Exception e) { } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportingTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { Reporting.runReport("AllCashEventsToday"); }catch(Exception e) { } } }
```

## Provenance

Embedded pages: `Reporting.html`, `Reporting_1.html`
