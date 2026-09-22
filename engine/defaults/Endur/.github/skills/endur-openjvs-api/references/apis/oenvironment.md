# OEnvironment

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OEnvironment extends java.lang.Object`

This class provides functions to set/get Openlink Environment variables.

## Constructors

### `OEnvironment`

```java
public OEnvironment()
```

No description documented.

## Methods

### `SetVariable`

```java
public static int SetVariable(java.lang.String lpName, java.lang.String lpValue)
```

This function sets an environment variable into the environment. The function can be used prior to the attach or initialization of the toolkit (Standalone Mode) to set variables needed by the toolkit. This function may be used to mimic runscript variable settings prior to attaching or initialization. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- lpName - Environment Variable Name.
- lpValue - Environment Variable Value.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** ENVIRONMENT_SetVariable

**Example:** Not to be called from a plugin.

### `GetVariable`

```java
public static java.lang.String GetVariable(java.lang.String lpName)
```

This function retrieves the value of the specified environment variable. This function retrieves the variable from the environment. The function may be used in conjunction with the ENVIRONMENT_SetVariable function. This function is similar to the Visual Basic environ function, although returns the value of the variable from the environment. The Visual Basic environ function returns the value of the variable from the process. This variable setting cannot be modified while the process is running. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- lpName - The environment variable for which to retrieve the value.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** ENVIRONMENT_GetVariable

**Example:** Not to be called from a plugin.

## Source examples

```java
Not to be called from a plugin.
```

## Provenance

Embedded pages: `OEnvironment.html`, `OEnvironment_1.html`
