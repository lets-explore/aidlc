# Capability

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class Capability extends java.lang.Object`

Contains methods to query system capabilities.

## Constructors

### `Capability`

```java
public Capability()
```

No description documented.

## Methods

### `checkCapability`

```java
public static int checkCapability(java.lang.String app_capability) throws OException
```

Used to query if a specific capability exists in the application's current configuration. Modules register their capabilities, which may include module, feature and version information. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- app_capability - The application capability that is being checked.

**Returns:** The result of the capability check. 1 for yes and 0 for no.

**Throws**
- OException - Will throw an OException if the capabilityCheck is unable to load the capability information stored in the database.

**AvsFunction:** SCRIPT_CAPABILITY_Check

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.fnd.Capability; public class CapabilityCheck implements IScript { public void execute(IContainerContext context) throws OException { String applicationCapability = "ModuleName/Version2.0"; int capabilityExists = Capability.checkCapability(applicationCapability); if(capabilityExists == 1) { // Execute code that is dependent on the application capability. OConsole.print("Capability '" + applicationCapability + "' exists."); } } }

### `getCapabilityTable`

```java
public static Table getCapabilityTable() throws OException
```

Gets a table of all capability strings. MINIMUM_SYSTEM_VERSION: V11

**Returns:** Returns a table with capability strings.

**Throws**
- OException

**AvsFunction:** SCRIPT_CAPABILITY_GetAll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.fnd.Capability; public class CapabilityCheck implements IScript { public void execute(IContainerContext context) throws OException { String applicationCapability = "ModuleName/Version2.0"; Table table = Capability.getCapabilityTable(); OConsole.print("Capability count: '" + table.getNumRows()); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.fnd.Capability; public class CapabilityCheck implements IScript { public void execute(IContainerContext context) throws OException { String applicationCapability = "ModuleName/Version2.0"; int capabilityExists = Capability.checkCapability(applicationCapability); if(capabilityExists == 1) { // Execute code that is dependent on the application capability. OConsole.print("Capability '" + applicationCapability + "' exists."); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.fnd.Capability; public class CapabilityCheck implements IScript { public void execute(IContainerContext context) throws OException { String applicationCapability = "ModuleName/Version2.0"; Table table = Capability.getCapabilityTable(); OConsole.print("Capability count: '" + table.getNumRows()); } }
```

## Provenance

Embedded pages: `Capability.html`, `Capability_1.html`
