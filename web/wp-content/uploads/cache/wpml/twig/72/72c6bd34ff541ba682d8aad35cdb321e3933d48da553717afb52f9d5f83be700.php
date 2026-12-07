<?php

/* st-db-cache-tables.twig */
class __TwigTemplate_7a1ae06408219595f04be35f1910f1994839450e9eaaf4100a7ff4a86a9dc453 extends Twig_Template
{
    public function __construct(Twig_Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = array(
        );
    }

    protected function doDisplay(array $context, array $blocks = array())
    {
        // line 1
        echo "<p>
    <input id=\"icl_run_st_db_cache_command\"
           type=\"button\" class=\"button-secondary\"
           value=\"";
        // line 4
        if (isset($context["buttonLabel"])) { $_buttonLabel_ = $context["buttonLabel"]; } else { $_buttonLabel_ = null; }
        echo twig_escape_filter($this->env, $_buttonLabel_, "html", null, true);
        echo "\"
           data-success-message=\"";
        // line 5
        if (isset($context["successMsg"])) { $_successMsg_ = $context["successMsg"]; } else { $_successMsg_ = null; }
        echo twig_escape_filter($this->env, $_successMsg_, "html", null, true);
        echo "\"
           data-nonce=\"";
        // line 6
        if (isset($context["nonce"])) { $_nonce_ = $context["nonce"]; } else { $_nonce_ = null; }
        echo twig_escape_filter($this->env, $_nonce_, "html", null, true);
        echo "\"
    />
    <br/>
    <small style=\"margin-left:10px;\">";
        // line 9
        if (isset($context["description"])) { $_description_ = $context["description"]; } else { $_description_ = null; }
        echo twig_escape_filter($this->env, $_description_, "html", null, true);
        echo "</small>
</p>";
    }

    public function getTemplateName()
    {
        return "st-db-cache-tables.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  41 => 9,  34 => 6,  29 => 5,  24 => 4,  19 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Twig_Source("", "st-db-cache-tables.twig", "/var/www/clients/client1/web497/web/cms/wp-content/plugins/wpml-string-translation/templates/troubleshooting/st-db-cache-tables.twig");
    }
}
