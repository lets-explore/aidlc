# SIMULATION_RUN_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SIMULATION_RUN_TYPE extends java.lang.Enum< SIMULATION_RUN_TYPE >`

No class-level description documented.

## Constants

- `ACCOUNTING_MANAGER_SIM_TYPE`
- `AMD_SIM_TYPE`
- `ARE_SIM_TYPE`
- `BNCHMRK_SIM_TYPE`
- `BOD_SIM_TYPE`
- `CORRECTIVE_ACCOUNTING_SIM_TYPE`
- `EOD_SIM_TYPE`
- `GEN_SIM_TYPE`
- `INTRA_DAY_SIM_TYPE`
- `NT_SIM_TYPE`
- `NUM_SIM_TYPE`
- `P_EOD_SIM_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static SIMULATION_RUN_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SIMULATION_RUN_TYPE c : SIMULATION_RUN_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SIMULATION_RUN_TYPE valueOf(java.lang.String name)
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
public static SIMULATION_RUN_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (SIMULATION_RUN_TYPE c : SIMULATION_RUN_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SIMULATION_RUN_TYPE.html`, `SIMULATION_RUN_TYPE_1.html`
