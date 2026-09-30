# APM_SCRIPT_EXECUTION_MODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum APM_SCRIPT_EXECUTION_MODE extends java.lang.Enum< APM_SCRIPT_EXECUTION_MODE >`

No class-level description documented.

## Constants

- `BATCH_PROCESS`
- `DEAL_PROCESS`
- `NOM_PROCESS`
- `SPLIT_PROCESS`

## Constructors

None documented.

## Methods

### `values`

```java
public static APM_SCRIPT_EXECUTION_MODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (APM_SCRIPT_EXECUTION_MODE c : APM_SCRIPT_EXECUTION_MODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static APM_SCRIPT_EXECUTION_MODE valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static APM_SCRIPT_EXECUTION_MODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (APM_SCRIPT_EXECUTION_MODE c : APM_SCRIPT_EXECUTION_MODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `APM_SCRIPT_EXECUTION_MODE.html`
