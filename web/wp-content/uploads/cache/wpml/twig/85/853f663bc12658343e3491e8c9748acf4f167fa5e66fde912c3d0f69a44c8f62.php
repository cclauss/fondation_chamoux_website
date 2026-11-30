<?php

/* reset-pro-trans-config.twig */
class __TwigTemplate_3e7428fa360ea82ed324b50da81fdd4a304eda3ec7fe28a8dcd54257aff20533 extends Twig_Template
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
        echo "<div class=\"icl_cyan_box\" id=\"";
        if (isset($context["placeHolder"])) { $_placeHolder_ = $context["placeHolder"]; } else { $_placeHolder_ = null; }
        echo twig_escape_filter($this->env, $_placeHolder_);
        echo "\">
\t<h3>";
        // line 2
        if (isset($context["strings"])) { $_strings_ = $context["strings"]; } else { $_strings_ = null; }
        echo twig_escape_filter($this->env, $this->getAttribute($_strings_, "title", array()), "html", null, true);
        echo "</h3>

\t<div class=\"icl_form_errors\">
\t\t";
        // line 5
        if (isset($context["strings"])) { $_strings_ = $context["strings"]; } else { $_strings_ = null; }
        echo twig_escape_filter($this->env, $this->getAttribute($_strings_, "alert1", array()), "html", null, true);
        echo "
\t\t<br/>
\t\t";
        // line 7
        if (isset($context["strings"])) { $_strings_ = $context["strings"]; } else { $_strings_ = null; }
        echo twig_escape_filter($this->env, $this->getAttribute($_strings_, "alert2", array()), "html", null, true);
        echo "
\t</div>
\t<p style=\"padding:6px;\">
\t\t<input id=\"icl_reset_pro_check\" type=\"checkbox\" value=\"1\"/>
\t\t&nbsp;<label for=\"icl_reset_pro_check\">";
        // line 11
        if (isset($context["strings"])) { $_strings_ = $context["strings"]; } else { $_strings_ = null; }
        echo twig_escape_filter($this->env, $this->getAttribute($_strings_, "checkBoxLabel", array()), "html", null, true);
        echo "</label>
\t</p>

\t<p style=\"padding:6px;\">
\t\t<a id=\"icl_reset_pro_but\" href=\"#\" class=\"button-primary button-primary-disabled\">
\t\t\t";
        // line 16
        if (isset($context["strings"])) { $_strings_ = $context["strings"]; } else { $_strings_ = null; }
        echo twig_escape_filter($this->env, $this->getAttribute($_strings_, "button", array()), "html", null, true);
        echo "
\t\t</a><span class=\"spinner\"></span>
\t</p>

</div>
<br clear=\"all\"/>";
    }

    public function getTemplateName()
    {
        return "reset-pro-trans-config.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  55 => 16,  46 => 11,  38 => 7,  32 => 5,  25 => 2,  19 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Twig_Source("", "reset-pro-trans-config.twig", "/var/www/clients/client1/web497/web/cms/wp-content/plugins/wpml-translation-management/templates/troubleshooting/reset-pro-trans-config.twig");
    }
}
