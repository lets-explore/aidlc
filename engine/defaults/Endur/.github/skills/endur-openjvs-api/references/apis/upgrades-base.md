# UpgradesBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class UpgradesBase extends java.lang.Object`

No class-level description documented.

## Constructors

### `UpgradesBase`

```java
public UpgradesBase()
```

No description documented.

## Methods

### `upgradeLegacyTablePicklistConfigurations`

```java
public static int upgradeLegacyTablePicklistConfigurations() throws OException
```

This function allows the user to upgrade all legacy Table Picklist blotter configurations into .NET GUI Data Grid configurations. MINIMUM_SYSTEM_VERSION: V16_1

**Throws**
- OException

**AvsFunction:** UPGRADE_UpgradeLegacyTablePicklistConfigurationsScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { UpgradesBase.upgradeLegacyTablePicklistConfigurations(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { UpgradesBase.upgradeLegacyTablePicklistConfigurations(); } }
```

## Provenance

Embedded pages: `UpgradesBase.html`, `UpgradesBase_1.html`
