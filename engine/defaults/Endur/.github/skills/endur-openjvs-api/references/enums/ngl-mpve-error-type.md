# NGL_MPVE_ERROR_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NGL_MPVE_ERROR_TYPE extends java.lang.Enum< NGL_MPVE_ERROR_TYPE >`

No class-level description documented.

## Constants

- `NGL_MPVE_ERROR_TYPE_ALL_PA_DEDICATED`
- `NGL_MPVE_ERROR_TYPE_ALLOCATED_VOLUME_ZERO`
- `NGL_MPVE_ERROR_TYPE_COMM_PROC_COMMIT`
- `NGL_MPVE_ERROR_TYPE_COMM_PROC_GENERATION`
- `NGL_MPVE_ERROR_TYPE_MORE_THAN_ONE_PATH`
- `NGL_MPVE_ERROR_TYPE_MORE_THAN_ONE_VAL_PATH`
- `NGL_MPVE_ERROR_TYPE_NO_ELECTION_CHOICE`
- `NGL_MPVE_ERROR_TYPE_NO_EQUITY_INS_ON_GROUP`
- `NGL_MPVE_ERROR_TYPE_NO_GROUP_ON_LOCATION`
- `NGL_MPVE_ERROR_TYPE_NO_NOM_PROD_MATRIX`
- `NGL_MPVE_ERROR_TYPE_NO_PA_NGL_KOPT`
- `NGL_MPVE_ERROR_TYPE_NO_PATH_TO_PLANT`
- `NGL_MPVE_ERROR_TYPE_NO_PLANT_TAILGATE`
- `NGL_MPVE_ERROR_TYPE_NO_PROPOSED_PA_NGL_KOPT`
- `NGL_MPVE_ERROR_TYPE_NO_QUALITY_ANALYSIS`
- `NGL_MPVE_ERROR_TYPE_NO_SUBGROUP_ON_LOCATION`
- `NGL_MPVE_ERROR_TYPE_NO_SUPPLY`
- `NGL_MPVE_ERROR_TYPE_NONE`
- `NGL_MPVE_ERROR_TYPE_PLANT_PATH_CONFIG`
- `NGL_MPVE_ERROR_TYPE_PROD_MATRIX_PA`
- `NGL_MPVE_ERROR_TYPE_RATE_AND_FUEL_FROM_PATH`

## Constructors

None documented.

## Methods

### `values`

```java
public static NGL_MPVE_ERROR_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NGL_MPVE_ERROR_TYPE c : NGL_MPVE_ERROR_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NGL_MPVE_ERROR_TYPE valueOf(java.lang.String name)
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
public static NGL_MPVE_ERROR_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (NGL_MPVE_ERROR_TYPE c : NGL_MPVE_ERROR_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NGL_MPVE_ERROR_TYPE.html`, `NGL_MPVE_ERROR_TYPE_1.html`
