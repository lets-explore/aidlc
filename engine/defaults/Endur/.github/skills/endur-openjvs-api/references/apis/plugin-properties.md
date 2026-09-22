# PluginProperties

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class PluginProperties extends java.lang.Object`

This class is used to retrieve properties from the database to be used by plugins.

## Constructors

### `PluginProperties`

```java
public PluginProperties()
```

No description documented.

## Methods

### `getAll`

```java
public static Table getAll() throws OException
```

This method returns all plugin properties from the database in the form of an OpenJVS Table. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** On success, this method will return a valid, non-null table of plugin properties. This table should not be freed by the caller, or modified in any way.

**Throws**
- OException - OException may be thrown, which would indicate a system error.

**AvsFunction:** SCRIPT_get_plugin_properties_table

**Example:** package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.PluginProperties; import com.olf.openjvs.Table; public class PluginPropertiesSample implements IScript { public void execute(IContainerContext context) throws OException { Table properties = PluginProperties.getAll(); properties.viewTable(); } }

### `getProperty`

```java
public static java.lang.String getProperty(java.lang.String property_name) throws OException
```

This method returns a plugin property value that corresponds to the property name given. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- property_name - The property name for which to retrieve the property value

**Returns:** On success, this method will return a string which contains the property value.

**Throws**
- OException - OException may be thrown, which would indicate a system error.

**AvsFunction:** SCRIPT_get_plugin_property

**Example:** package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.PluginProperties; public class PluginPropertiesSample implements IScript { public void execute(IContainerContext context) throws OException { String propertyName = this.getClass().getName().concat(".MY_PROPERTY"); String propertyValue = PluginProperties.getProperty(propertyName); OConsole.oprint(propertyValue); } }

### `installProperty`

```java
public static OLF_RETURN_CODE installProperty(java.lang.String property_name, java.lang.String property_value) throws OException
```

This method installs a new plugin property. This method should only be called from Core OpenJVS plugins. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- property_name - The property name
- property_value - The property value

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException may be thrown in the case of a system error.

**AvsFunction:** SCRIPT_install_plugin_property

**Example:** package com.customer.samplestub; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.InitialPluginCategory; import com.olf.openjvs.OException; import com.olf.openjvs.PluginProperties; import com.olf.openjvs.Upgrades; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; @InitialPluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_AVAILABLE_PACKAGE) public class SampleStubInstaller implements IScript { @Override public void execute(IContainerContext context) throws OException { // Properties for SampleStubScript PluginProperties.installProperty("com.customer.samplestub.SampleStubScript.SAMPLE_PROPERTY", "Sample Property Value"); Upgrades.loadOtkJarInstallPackage("OlSampleStub.jar", "SAMPLE_STUB", "otk/openjvs/ol_lib"); } }

### `deleteProperty`

```java
public static OLF_RETURN_CODE deleteProperty(java.lang.String property_name) throws OException
```

This method deletes a plugin property from the database. This method should only be called from a Core OpenJVS plugin. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- property_name - The name of the property to delete

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException may be thrown in the case of a system error.

**AvsFunction:** SCRIPT_delete_plugin_property

**Example:** package com.customer.samplestub; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.InitialPluginCategory; import com.olf.openjvs.OException; import com.olf.openjvs.PluginProperties; import com.olf.openjvs.Upgrades; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; @InitialPluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_AVAILABLE_PACKAGE) public class SampleStubUninstaller implements IScript { @Override public void execute(IContainerContext context) throws OException { PluginProperties.deleteProperty("com.customer.samplestub.SampleStubScript.SAMPLE_PROPERTY"); } }

## Source examples

```java
package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.PluginProperties; import com.olf.openjvs.Table; public class PluginPropertiesSample implements IScript { public void execute(IContainerContext context) throws OException { Table properties = PluginProperties.getAll(); properties.viewTable(); } }
```

```java
package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.PluginProperties; public class PluginPropertiesSample implements IScript { public void execute(IContainerContext context) throws OException { String propertyName = this.getClass().getName().concat(".MY_PROPERTY"); String propertyValue = PluginProperties.getProperty(propertyName); OConsole.oprint(propertyValue); } }
```

```java
package com.customer.samplestub; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.InitialPluginCategory; import com.olf.openjvs.OException; import com.olf.openjvs.PluginProperties; import com.olf.openjvs.Upgrades; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; @InitialPluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_AVAILABLE_PACKAGE) public class SampleStubInstaller implements IScript { @Override public void execute(IContainerContext context) throws OException { // Properties for SampleStubScript PluginProperties.installProperty("com.customer.samplestub.SampleStubScript.SAMPLE_PROPERTY", "Sample Property Value"); Upgrades.loadOtkJarInstallPackage("OlSampleStub.jar", "SAMPLE_STUB", "otk/openjvs/ol_lib"); } }
```

```java
package com.customer.samplestub; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.InitialPluginCategory; import com.olf.openjvs.OException; import com.olf.openjvs.PluginProperties; import com.olf.openjvs.Upgrades; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; @InitialPluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_AVAILABLE_PACKAGE) public class SampleStubUninstaller implements IScript { @Override public void execute(IContainerContext context) throws OException { PluginProperties.deleteProperty("com.customer.samplestub.SampleStubScript.SAMPLE_PROPERTY"); } }
```

## Provenance

Embedded pages: `PluginProperties.html`, `PluginProperties_1.html`
